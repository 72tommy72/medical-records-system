import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { AppointmentController } from './appointment.controller';
import { Patient, PatientSchema } from '../Patient/schemas/Patient.schema';
import { Doctor, DoctorSchema } from '../Doctor/schemas/Doctor.schema';
import { AppointmentSchemaRegister } from './schemas/Appointment.schema';
import { AppointmentService } from './appointment.service';


@Module({
    imports: [
        AppointmentSchemaRegister,
        MongooseModule.forFeature([
            { name: Patient.name, schema: PatientSchema },
            { name: Doctor.name, schema: DoctorSchema },
        ]),
    ],
    controllers: [AppointmentController],
    providers: [AppointmentService],
})
export class AppointmentModule { }
