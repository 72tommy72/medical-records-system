import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuthDocument = Auth & Document;

@Schema({ timestamps: true })
export class Auth {
    // User credentials
    @Prop({
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 20,
    })
    name!: string;

    @Prop({
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    })
    email!: string;

    @Prop({
        required: true,
        minlength: 6,
    })
    password!: string;
    @Prop()
    activationCode?: string;
    // User status
    @Prop({ default: false })
    isConfirmed!: boolean;

    @Prop({ default: false })
    isLogged!: boolean;

    @Prop({ default: false })
    isBlocked!: boolean;

    // User role
    @Prop({
        enum: ['admin', 'doctor', 'patient'],
        default: 'patient',
    })
    role!: 'admin' | 'doctor' | 'patient';
    @Prop()
    forgetCode?: string;

    // Contact info
    @Prop()
    phone?: string;

    @Prop()
    address?: string;

    @Prop()
    gender?: string;

    @Prop()
    dateOfBirth?: Date;
}

export const AuthSchema = SchemaFactory.createForClass(Auth);
export const AuthSchemaRegister = MongooseModule.forFeature([{ name: Auth.name, schema: AuthSchema }]);
