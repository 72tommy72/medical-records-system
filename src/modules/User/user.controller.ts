import {
    Controller,
    Get,
    Param,
    Patch,
    Delete,
    Body,
    UseGuards,
} from '@nestjs/common';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { updateUserPasswordSchema, updateUserSchema } from './validation/user.joi';
import { UpdateUserDto, UpdateUserPasswordDto } from './validation/user.dto';
import { UserService } from './user.service';
import { AuthGuard } from 'src/guard/auth/auth.guard';


@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }
    @Get()
    @UseGuards(AuthGuard)
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    @UseGuards(AuthGuard)
    findOne(@Param('id') id: string) {
        return this.userService.findOne(id);
    }

    @Patch(':id')
    @UseGuards(AuthGuard)
    update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateUserSchema)) body: UpdateUserDto,
    ) {
        return this.userService.update(id, body);
    }

    @Patch(':id/password')
    @UseGuards(AuthGuard)
    updatePassword(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateUserPasswordSchema)) body: UpdateUserPasswordDto,
    ) {
        return this.userService.updatePassword(id, body);
    }

    @Delete(':id')
    @UseGuards(AuthGuard)
    remove(@Param('id') id: string) {
        return this.userService.remove(id);
    }
}
