import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { MedicalFileService } from './medical-file.service';
import { MedicalFile, MedicalFileSchema } from './schemas/MedicalFile.schema';
import { Patient, PatientSchema } from '../Patient/schemas/Patient.schema';
import { MedicalVisit, MedicalVisitSchema } from '../MedicalVisit/schemas/MedicalVisit.schema';
import { MedicalFileController } from './medical-file.controller';


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: MedicalFile.name, schema: MedicalFileSchema },
            { name: Patient.name, schema: PatientSchema },
            { name: MedicalVisit.name, schema: MedicalVisitSchema },
        ]),
    ],
    controllers: [MedicalFileController],
    providers: [MedicalFileService],
})
export class MedicalFileModule { }
