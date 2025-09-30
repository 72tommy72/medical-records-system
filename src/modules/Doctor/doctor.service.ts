import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { Doctor } from "./schemas/Doctor.schema";
import { InjectModel } from '@nestjs/mongoose';
import { Model } from "mongoose";
import { CreateDoctorDto, UpdateDoctorDto } from "./validation/doctor.dto";
import { Request } from 'express';

@Injectable()
export class DoctorService {
    constructor(
        @InjectModel(Doctor.name)
        private _DoctorModel: Model<Doctor>,
    ) { }

    async create(createDto: CreateDoctorDto, req: Request) {
        const email = (req as any)?.user?.email;

        if ((createDto as any).email !== email) {
            throw new BadRequestException('Email does not match authenticated user');
        }

        const doctor = await this._DoctorModel.findOne({ email });
        if (doctor) throw new BadRequestException('Doctor already exists');

        return this._DoctorModel.create(createDto);
    }

    async findAll() {
        const doctors = await this._DoctorModel.find();
        if (!doctors.length) throw new NotFoundException('No doctors found');
        return doctors;
    }

    async findOne(id: string) {
        const doctor = await this._DoctorModel.findById(id);
        if (!doctor) throw new NotFoundException('Doctor not found');
        return doctor;
    }

    async update(id: string, updateDto: UpdateDoctorDto, req: Request) {
        const user = (req as any).user;

        const doctor = await this._DoctorModel.findById(id);
        if (!doctor) throw new NotFoundException('Doctor not found');

        if (user.role !== 'Admin' && user._id.toString() !== doctor._id.toString()) {
            throw new ForbiddenException('You are not allowed to update this doctor');
        }

        const updated = await this._DoctorModel.findByIdAndUpdate(id, updateDto, { new: true });
        return updated;
    }


    async delete(id: string) {
        const doctor = await this._DoctorModel.findById(id);
        if (!doctor) throw new NotFoundException('Doctor not found');

        await this._DoctorModel.findByIdAndDelete(id);
        return { message: 'Doctor deleted successfully' };
    }


    async findByEmailOrPhone(emailOrPhone: string) {
        const doctor = await this._DoctorModel.findOne({
            $or: [
                { email: emailOrPhone },
                { phone: emailOrPhone },
            ],
        });
        if (!doctor) throw new NotFoundException('Doctor not found');
        return doctor;
    }
}
