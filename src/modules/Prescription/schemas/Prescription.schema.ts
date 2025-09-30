import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type PrescriptionDocument = Prescription & Document;

@Schema({ timestamps: true })

export class Prescription {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'MedicalVisit' })
    visit!: mongoose.Types.ObjectId;
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true })
    doctor!: mongoose.Types.ObjectId;

    @Prop()
    medicationName!: string;

    @Prop()
    dosage!: string;

    @Prop()
    duration!: string;
}
export const PrescriptionSchema = SchemaFactory.createForClass(Prescription);
export const PrescriptionSchemaRegister = MongooseModule.forFeature([{ name: Prescription.name, schema: PrescriptionSchema }]);
