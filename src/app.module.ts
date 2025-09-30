import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import Joi from 'joi';
import { AppointmentModule } from './modules/Appointment/appointment.module';
import { DoctorModule } from './modules/Doctor/doctor.module';
import { MedicalFileModule } from './modules/MedicalFile/medical-file.module';
import { MedicalVisitModule } from './modules/MedicalVisit/medical-visit.module';
import { PatientModule } from './modules/Patient/patient.module';
import { PrescriptionModule } from './modules/Prescription/prescription.module';
import { UserModule } from './modules/User/user.module';

@Module({
  imports: [
    AuthModule,
    AppointmentModule,
    DoctorModule,
    MedicalFileModule,
    MedicalVisitModule,
    PatientModule,
    PrescriptionModule,
    UserModule,
    MongooseModule.forRoot('mongodb://localhost:27017/medical-records'),
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test', 'provision')
          .default('development'),
        PORT: Joi.number().port().default(3000),
      }),
      validationOptions: {
        allowUnknown: true,
        abortEarly: false,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
