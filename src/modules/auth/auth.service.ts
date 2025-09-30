import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto, RegisterDto } from './validation/auth.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Auth } from './schemas/Auth.schema';
import { Model } from 'mongoose';
import { sendEmail } from 'src/Utils/sendEmail';
import { forgetCodeTemp, signUpTemp } from 'src/Utils/generateHTML';
import randomstring from "randomstring";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { Token } from 'src/models/token.schema';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        @InjectModel(Auth.name) private userModel: Model<Auth>,
        @InjectModel(Token.name) private tokenModel: Model<Token>,
    ) { }
    async register(body: RegisterDto) {
        //data
        const { email } = body;
        const isUser = await this.userModel.findOne({ email });
        if (isUser) {
            const user = await this.userModel.find({
                isConfirmed: {
                    $exists: true,
                },
            });
            if (isUser.isConfirmed == true) {
                throw new Error('User already exists');
            } else {
                //hash password
                const hashPassword = bcrypt.hashSync(
                    body.password,
                    Number(process.env.SALT_ROUNDS),
                );
                // create confirmation link
                const activationCode = crypto
                    .randomBytes(64)
                    .toString('hex');
                //save another activationCode & password
                isUser.password = hashPassword;
                isUser.activationCode = activationCode;
                await isUser.save();
                isUser.activationCode = activationCode;
                await isUser.save();
                //create confirmationLink
                const link = `http://localhost:3000/auth/confirmEmail/${activationCode}`;
                // send confirmation email
                const isEmailSent = await sendEmail({
                    to: email,
                    subject: 'Confirmation Email',
                    html: signUpTemp(link),
                });
                //check confirmation
                try {
                    await isEmailSent;
                } catch (error) {
                    throw new Error('Please try again later or contact the support team');
                }
                //return response
                return {
                    success: true,
                    message: 'check your email',
                };
            }
        }
        //hash password
        const hashPassword = bcrypt.hashSync(
            body.password,
            Number(process.env.SALT_ROUNDS),
        );
        // create confirmation link
        const activationCode = require('crypto').randomBytes(64).toString('hex');
        //create new user
        await this.userModel.create({
            ...body,
            password: hashPassword,
            activationCode,
        });

        //create confirmationLink
        const link = `http://localhost:3000/auth/confirmEmail/${activationCode}`;
        // send confirmation email

        const isEmailSent = await sendEmail({
            to: email,
            subject: 'Confirmation Email',
            html: signUpTemp(link),
        });

        try {
            await isEmailSent;
        } catch (error) {
            return {
                success: false,
                message: 'Please try again later or contact the support team',
            };
        }
        //return response
        return {
            success: true,
            message: 'activate your account',
            activationCode,
        };
    }
    async activateAccount(activationCode: string) {
        const user = await this.userModel.findOne(
            { activationCode },
            { isConfirmed: true, $unset: { activationCode: 1 } },
            { new: true }
        );
        if (!user) {
            throw new Error('User not found');
        }
        return {
            success: true,
            message: 'Email confirmed successfully',
        };
    }
    async login(body: LoginDto) {
        const { email } = body;
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new Error('User not found');
        }
        const token = this.jwtService.sign(
            { id: user['_id'], email: user.email },
            { expiresIn: process.env.JWT_EXPIRES_IN, secret: process.env.JWT_SECRET },
        );
        await this.tokenModel.create({
            user: user._id,
            token,
            expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
        });
        return {
            token,
        };
    }

    async sendForgetPassword(email: string) {
        const user = await this.userModel.findOne({ email });
        if (!user) throw new Error('User not found');

        const code = randomstring.generate({ length: 6, charset: 'numeric' });
        user.forgetCode = code;
        await user.save();

        const isSent = await sendEmail({
            to: email,
            subject: 'Reset Password',
            html: forgetCodeTemp(code),
        });

        try {
            await isSent;
        } catch (error) {
            throw new Error('Failed to send reset password email');
        }
    }

    async resetPassword(email: string, code: string, password: string) {
        const user = await this.userModel.findOne({ email, forgetCode: code });
        if (!user) throw new Error('Invalid email or code');

        user.password = bcrypt.hashSync(password, Number(process.env.SALT_ROUNDS));
        user.forgetCode = undefined;
        await user.save();

        const tokens = await this.tokenModel.find({ user: user._id });
        await Promise.all(
            tokens.map((token) => {
                token.isValid = false;
                return token.save();
            }),
        );
    }
    async logout(userId: string) {
        return this.tokenModel.findByIdAndUpdate(userId, { token: null });
    }
}
