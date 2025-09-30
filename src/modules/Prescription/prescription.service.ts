import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Prescription, PrescriptionDocument } from "./schemas/Prescription.schema";
import { Model } from "mongoose";
import { CreatePrescriptionDto, UpdatePrescriptionDto } from "./validation/prescription.dto";

@Injectable()
export class PrescriptionService {
  constructor(
    @InjectModel(Prescription.name)
    private readonly _PrescriptionModel: Model<PrescriptionDocument>,
  ) { }
  async create(createDto: CreatePrescriptionDto) {
    return await this._PrescriptionModel.create(createDto);
  }
  async findAll() {
    const prescriptions = await this._PrescriptionModel.find();
    if (!prescriptions) {
      throw new Error('Prescriptions not found');
    }
    return prescriptions;
  }

  async findOne(id: string) {
    const prescription = await this._PrescriptionModel.findById(id);
    if (!prescription) {
      throw new Error('Prescription not found');
    }
    return prescription;
  }

  async update(id: string, updateDto: UpdatePrescriptionDto, req: Request) {
    const user = (req as any).user;

    const prescription = await this._PrescriptionModel.findById(id);
    if (!prescription) {
      throw new NotFoundException('Prescription not found');
    }


    if (prescription.doctor.toString() !== user._id.toString()) {
      throw new ForbiddenException('You are not authorized to update this prescription');
    }

    const updated = await this._PrescriptionModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });

    return updated;
  }
  async remove(id: string, req: Request) {
    const user = (req as any).user;

    const prescription = await this._PrescriptionModel.findByIdAndDelete(id);
    if (!prescription) {
      throw new Error('Prescription not found');
    }
    if (prescription.doctor.toString() !== user._id.toString()) {
      throw new ForbiddenException('You are not authorized to update this prescription');
    }
    return prescription;
  }
}