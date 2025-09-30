import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type MedicalVisitDocument = MedicalVisit & Document;

@Schema({ timestamps: true })

export class MedicalVisit {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Patient' })
    patient!: mongoose.Types.ObjectId;


    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' })
    doctor!: mongoose.Types.ObjectId;

    @Prop()
    complaint!: string;

    @Prop()
    diagnosis!: string;

    @Prop()
    notes!: string;
}
export const MedicalVisitSchema = SchemaFactory.createForClass(MedicalVisit);
export const MedicalVisitSchemaRegister = MongooseModule.forFeature([{ name: MedicalVisit.name, schema: MedicalVisitSchema }]);
