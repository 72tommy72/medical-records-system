import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Auth } from 'src/modules/auth/schemas/Auth.schema';
import { Request } from 'express';
import { Token } from 'src/models/token.schema';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private reflector: Reflector,
    @InjectModel(Auth.name) private userModel: Model<Auth>,
    @InjectModel(Token.name) private tokenModel: Model<Token>,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    let token;
    const authentication = request.headers.authorization;
    if (!token && !authentication?.startsWith(process.env.BEARER_TOKEN || 'Bearer ')) {
      throw new UnauthorizedException('Authorization header is missing or invalid');
    }

    token = authentication?.split(process.env.BEARER_TOKEN || 'Bearer ')[1];
    if (!token) {
      throw new UnauthorizedException('Token not provided');
    }

    try {
      const decoded = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET,
      });

      if (!decoded?.id) {
        throw new UnauthorizedException('Invalid token payload');
      }

      // ✅ Check if token exists in DB and is valid
      const foundToken = await this.tokenModel.findOne({ token, isValid: true });
      if (!foundToken) {
        throw new UnauthorizedException('Token is not valid or has expired');
      }

      const user = await this.userModel.findById(decoded.id);
      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      const roles = this.reflector.getAllAndOverride<string[]>('roles', [
        context.getHandler(),
        context.getClass(),
      ]);

      if (roles && !roles.includes(user.role)) {
        throw new ForbiddenException('You are not authorized to access this resource');
      }

      request['user'] = user;
      return true;
    } catch (error) {
      throw new UnauthorizedException((error as any)?.message || 'Token verification failed');
    }
  }
}
