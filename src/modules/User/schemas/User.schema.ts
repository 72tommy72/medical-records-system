import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
    @Prop({ required: true })
    name!: string;

    @Prop({ required: true, unique: true })
    email!: string;

    @Prop({ required: true })
    password!: string;

    @Prop({ enum: ['admin', 'doctor', 'patient'], default: 'patient' })
    role!: string;

    @Prop()
    gender!: string;

    @Prop()
    dateOfBirth!: Date;

    @Prop()
    phone!: string;

    @Prop()
    specialization?: string; // for doctors only

    @Prop()
    isActive!: boolean;
}

export const UserSchema = SchemaFactory.createForClass(User);
export const UserSchemaRegister = MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]);
