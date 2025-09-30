import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type MedicalFileDocument = MedicalFile & Document;

@Schema({ timestamps: true })
export class MedicalFile {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Patient' })
    patient!: mongoose.Types.ObjectId;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'MedicalVisit' })
    visit!: mongoose.Types.ObjectId;

    @Prop()
    fileUrl!: string;

    @Prop()
    cloudinaryId!: string; // NEW: store Cloudinary public_id

    @Prop({ enum: ['pdf', 'image', 'doc'], default: 'pdf' })
    fileType!: string; // pdf, image, etc

}
export const MedicalFileSchema = SchemaFactory.createForClass(MedicalFile);
export const MedicalFileSchemaRegister = MongooseModule.forFeature([{ name: MedicalFile.name, schema: MedicalFileSchema }]);
