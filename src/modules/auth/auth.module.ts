import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { ConfigModule } from "@nestjs/config";
import { AuthSchemaRegister } from "./schemas/Auth.schema";
import { JwtService } from "@nestjs/jwt";

@Module({
    imports: [
        AuthSchemaRegister,
        ConfigModule, 
    ],
    controllers: [AuthController],
    providers: [JwtService,AuthService],
    exports: []
})
export class AuthModule { }