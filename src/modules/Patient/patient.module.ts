import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Patient, PatientSchema } from './schemas/Patient.schema';
import { User, UserSchema } from '../User/schemas/User.schema';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';


@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Patient.name, schema: PatientSchema },
            { name: User.name, schema: UserSchema },
        ]),
    ],
    controllers: [PatientController],
    providers: [PatientService],
})
export class PatientModule { }
