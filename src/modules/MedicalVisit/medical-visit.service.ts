import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from 'mongoose';
import { MedicalVisit, MedicalVisitDocument } from './schemas/MedicalVisit.schema';
import { CreateMedicalVisitDto, UpdateMedicalVisitDto } from "./validation/medicalVisit.dto";

@Injectable()
export class MedicalVisitService {
    constructor(
        @InjectModel(MedicalVisit.name)
        private readonly _MedicalVisitModel: Model<MedicalVisitDocument>,
    ) { }

    async create(createDto: CreateMedicalVisitDto) {
        return this._MedicalVisitModel.create(createDto);
    }

    async findAll() {
        return this._MedicalVisitModel.find();
    }
    async findOne(id: string) {
        const visit = await this._MedicalVisitModel.findById(id);
        if (!visit) {
            throw new Error('Visit not found');
        }
        return visit;
    }
    async update(id: string, updateDto: UpdateMedicalVisitDto, req: Request) {
        const user = (req as any).user;

        const visit = await this._MedicalVisitModel.findById(id);
        if (!visit) {
            throw new NotFoundException('Visit not found');
        }

        if (visit.doctor.toString() !== user._id.toString()) {
            throw new ForbiddenException('You are not authorized to update this visit');
        }

        const updated = await this._MedicalVisitModel.findByIdAndUpdate(id, updateDto, { new: true });
        return updated;
    }

    async remove(id: string, req: Request) {
        const user = (req as any).user;

        const visit = await this._MedicalVisitModel.findById(id);
        if (!visit) {
            throw new NotFoundException('Visit not found');
        }


        if (visit.doctor.toString() !== user._id.toString()) {
            throw new ForbiddenException('You are not authorized to delete this visit');
        }

        await this._MedicalVisitModel.findByIdAndDelete(id);
        return { message: 'Visit deleted successfully' };
    }

}