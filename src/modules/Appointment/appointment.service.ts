import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Appointment, AppointmentDocument } from './schemas/Appointment.schema';
import { CreateAppointmentDto, UpdateAppointmentDto } from './validation/appointment.dto';
import { Request } from 'express';
import { User, UserDocument } from '../User/schemas/User.schema';

@Injectable()
export class AppointmentService {
    constructor(
        @InjectModel(Appointment.name)
        private readonly _AppointmentModel: Model<AppointmentDocument>,
        @InjectModel(User.name)
        private readonly _UserModel: Model<UserDocument>,
    ) { }

    async create(createDto: CreateAppointmentDto) {
        return this._AppointmentModel.create(createDto);
    }

    async findAll() {
        return this._AppointmentModel.find().populate(['doctor', 'patient']);
    }

    async findOne(id: string) {
        const appointment = await this._AppointmentModel.findById(id).populate(['doctor', 'patient']);
        if (!appointment) throw new NotFoundException('Appointment not found');
        return appointment;
    }

    async update(id: string, updateDto: UpdateAppointmentDto, req: Request) {
        const user = (req as any).user;

        const appointment = await this._AppointmentModel.findById(id);
        if (!appointment) throw new NotFoundException('Appointment not found');

        // Only the patient who created the appointment can update it
        if (appointment.patient.toString() !== user._id.toString()) {
            throw new ForbiddenException('You are not authorized to update this appointment');
        }

        const updated = await this._AppointmentModel.findByIdAndUpdate(id, updateDto, { new: true });
        return updated;
    }

    async remove(id: string, req: Request) {
        const user = (req as any).user;

        const appointment = await this._AppointmentModel.findById(id);
        if (!appointment) throw new NotFoundException('Appointment not found');

        // Only the patient who created the appointment can delete it
        if (appointment.patient.toString() !== user._id.toString()) {
            throw new ForbiddenException('You are not authorized to delete this appointment');
        }

        await appointment.deleteOne();

        return { message: 'Appointment deleted successfully' };
    }
}
