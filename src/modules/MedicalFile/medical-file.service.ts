import { Injectable } from "@nestjs/common";
import { Model } from "mongoose";
import { MedicalFile } from "./schemas/MedicalFile.schema";
import { InjectModel } from "@nestjs/mongoose";
import { CreateMedicalFileDto } from "./validation/medicalFile.dto";

@Injectable()
export class MedicalFileService {
    constructor(
        @InjectModel(MedicalFile.name)
        private readonly _MedicalFile: Model<MedicalFile>) { }
    async create(body: CreateMedicalFileDto) {
        const medicalFile = await this._MedicalFile.create(body);
        if (!medicalFile) {
            throw new Error('Medical file not created');
        }
        return {
            medicalFile,
        };
    }

    async findAll() {
        const medicalFiles = await this._MedicalFile.find();
        if (!medicalFiles) {
            throw new Error('Medical files not found');
        }
        return {
            medicalFiles,
        }

    }
    async findOne(id: string) {
        const medicalFile = await this._MedicalFile.findById(id);
        if (!medicalFile) {
            throw new Error('Medical file not found');
        }
        return {
            medicalFile,
        }
    }
    async remove(id: string) {
        const medicalFile = await this._MedicalFile.findByIdAndDelete(id);
        if (!medicalFile) {
            throw new Error('Medical file not found');
        }
        return {
            message: 'Medical file deleted successfully',
        }
    }
}