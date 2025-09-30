import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Prescription, PrescriptionSchema } from './schemas/Prescription.schema';
import { MedicalVisit, MedicalVisitSchema } from '../MedicalVisit/schemas/MedicalVisit.schema';
import { PrescriptionController } from './prescription.controller';
import { PrescriptionService } from './prescription.service';


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Prescription.name, schema: PrescriptionSchema },
            { name: MedicalVisit.name, schema: MedicalVisitSchema },
        ]),
    ],
    controllers: [PrescriptionController],
    providers: [PrescriptionService],
})
export class PrescriptionModule { }
