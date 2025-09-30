import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MedicalVisit, MedicalVisitSchema } from './schemas/MedicalVisit.schema';
import { Doctor, DoctorSchema } from '../Doctor/schemas/Doctor.schema';
import { Patient, PatientSchema } from '../Patient/schemas/Patient.schema';
import { MedicalVisitController } from './medical-visit.controller';
import { MedicalVisitService } from './medical-visit.service';


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: MedicalVisit.name, schema: MedicalVisitSchema },
            { name: Doctor.name, schema: DoctorSchema },
            { name: Patient.name, schema: PatientSchema },
        ]),
    ],
    controllers: [MedicalVisitController],
    providers: [MedicalVisitService],
})
export class MedicalVisitModule { }
