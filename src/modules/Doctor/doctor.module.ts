import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { DoctorController } from './doctor.controller';
import { DoctorService } from './doctor.service';
import { DoctorSchemaRegister } from './schemas/Doctor.schema';
import { User, UserSchema } from '../User/schemas/User.schema';


@Module({
    imports: [
        DoctorSchemaRegister,
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    ],
    controllers: [DoctorController],
    providers: [DoctorService],
})
export class DoctorModule { }
