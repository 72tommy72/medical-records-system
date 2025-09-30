import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type DoctorDocument = Doctor & Document;

@Schema({ timestamps: true })

export class Doctor {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user!: mongoose.Types.ObjectId;

    @Prop()
    specialization!: string;

    @Prop()
    availableTimes!: string[]; // e.g. ["Mon 10:00", "Wed 15:00"]
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);
export const DoctorSchemaRegister = MongooseModule.forFeature([{ name: Doctor.name, schema: DoctorSchema }]);
