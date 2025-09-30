import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type PatientDocument = Patient & Document;

@Schema({ timestamps: true })

export class Patient {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user!: mongoose.Types.ObjectId;

    @Prop()
    bloodType?: string;

    @Prop()
    chronicDiseases?: string[];

    @Prop()
    allergies?: string[];
}

export const PatientSchema = SchemaFactory.createForClass(Patient);
export const PatientSchemaRegister = MongooseModule.forFeature([{ name: Patient.name, schema: PatientSchema }]);
