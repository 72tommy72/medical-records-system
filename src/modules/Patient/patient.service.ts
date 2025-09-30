import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Patient, PatientDocument } from "./schemas/Patient.schema";
import { Model } from "mongoose";
import { CreatePatientDto, UpdatePatientDto } from "./validation/patient.dto";

@Injectable()
export class PatientService {
  constructor(
    @InjectModel(Patient.name)
    private readonly _PatientModel: Model<PatientDocument>
  ) { }
  async create(createDto: CreatePatientDto) {

    return await this._PatientModel.create(createDto);
  }
  async findAll() {
    return await this._PatientModel.find();
  }
  async findOne(id: string) {
    return await this._PatientModel.findById(id);
  }
  async update(id: string, updateDto: UpdatePatientDto, req: Request) {
    const user = (req as any).user;
    const patient = await this._PatientModel.findById(id);
    if (!patient) throw new NotFoundException('Patient not found');
    if (patient.user.toString() !== user._id.toString()) {
      throw new ForbiddenException('You are not authorized to update this patient');
    }
    return await this._PatientModel.findByIdAndUpdate(id, updateDto, {
      new: true,
    });
  }
  async remove(id: string) {
    return await this._PatientModel.findByIdAndDelete(id);
  }
}