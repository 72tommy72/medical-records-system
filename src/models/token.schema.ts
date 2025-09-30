import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { Document } from 'mongoose';

export type TokenDocument = Token & Document;

@Schema({ timestamps: true })
export class Token {
    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true })
    user!: mongoose.Types.ObjectId;

    @Prop({ required: true })
    token!: string;

    @Prop({ default: false })
    isValid!: boolean;
    @Prop({ type: Date })
    expiresAt?: Date;
}

export const TokenSchema = SchemaFactory.createForClass(Token);

export const TokenSchemaRegister = MongooseModule.forFeature([
    { name: Token.name, schema: TokenSchema },
]);
