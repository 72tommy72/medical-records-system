import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type AppointmentDocument = Appointment & Document;

@Schema({ timestamps: true })
export class Appointment {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Patient' })
    patient!: mongoose.Types.ObjectId;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' })
    doctor!: mongoose.Types.ObjectId;

    @Prop()
    date!: Date;

    @Prop({ enum: ['scheduled', 'completed', 'cancelled'], default: 'scheduled' })
    status!: string;
}

export const AppointmentSchema = SchemaFactory.createForClass(Appointment);
export const AppointmentSchemaRegister = MongooseModule.forFeature([{ name: Appointment.name, schema: AppointmentSchema }]);
