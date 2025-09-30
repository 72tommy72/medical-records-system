import {
    Controller,
    Post,
    Body,
    Patch,
    UseGuards,
    Req,
    Param,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto, ResetPasswordDto, SendForgetPasswordDto } from './validation/auth.dto';
import { registerSchema, loginSchema, resetPasswordSchema, sendForgetPasswordSchema } from './validation/auth.joi';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { AuthGuard } from 'src/guard/auth/auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register')
    async register(
        @Body(new JoiValidationPipe(registerSchema)) body: RegisterDto,
    ) {
        const activateAccount = await this.authService.register(body);
        return {
            statusCode: 201,
            message: 'User registered successfully',
            activateAccount,
        };
    }

    @Patch('confirm-email/:activationCode')
    async activateAccount(
        @Param('activationCode') activationCode: string,
    ) {
        const user = await this.authService.activateAccount(activationCode);
        return {
            statusCode: 200,
            message: 'Account activated successfully',
            user,
        };
    }

    @Post('login')
    async login(
        @Body(new JoiValidationPipe(loginSchema)) body: LoginDto,
    ) {
        const token = await this.authService.login(body);
        return {
            statusCode: 200,
            message: 'User logged in successfully',
            token,
        };
    }



    @Post('forget-password')
    async forgetPassword(
        @Body(new JoiValidationPipe(sendForgetPasswordSchema)) body: SendForgetPasswordDto,

    ) {
        await this.authService.sendForgetPassword(body.email);
        return {
            statusCode: 200,
            message: 'Reset password code sent to email',
        };
    }

    @Patch('reset-password')
    async resetPassword(
        @Body(new JoiValidationPipe(resetPasswordSchema)) body: ResetPasswordDto,
    ) {
        await this.authService.resetPassword(body.email, body.code, body.password);
        return {
            statusCode: 200,
            message: 'Password reset successfully',
        };
    }

    @Post('logout')
    @UseGuards(AuthGuard)
    async logout(@Req() req: any) {
        await this.authService.logout(req.user.id);
        return {
            statusCode: 200,
            message: 'User logged out successfully',
        };
    }
}
