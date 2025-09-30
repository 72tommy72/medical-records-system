import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { DoctorService } from './doctor.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createDoctorSchema, updateDoctorSchema } from './validation/doctor.joi';
import { CreateDoctorDto, UpdateDoctorDto } from './validation/doctor.dto';
import { AuthGuard } from 'src/guard/auth/auth.guard';
import { Roles } from 'src/decorator/roles/roles.decorator';


@Controller('doctors')
export class DoctorController {
    constructor(private readonly doctorService: DoctorService) { }

    @Post()
    create(
        @Body(new JoiValidationPipe(createDoctorSchema)) createDto: CreateDoctorDto,
        @Req() req: Request,
    ) {
        const doctor = this.doctorService.create(createDto, req as any);
        return {
            statusCode: 201,
            message: 'Doctor created successfully',
            doctor,
        }
    }

    @Get()
    findAll() {
        const doctors = this.doctorService.findAll();
        return {
            statusCode: 201,
            message: 'Doctors created successfully',
            doctors,
        }
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        const doctor = this.doctorService.findOne(id);
        return {
            statusCode: 201,
            message: 'Doctor created successfully',
            doctor,
        }
    }

    @Patch(':id')
    @Roles(['admin', "doctor"])
    @UseGuards(AuthGuard)
    update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updateDoctorSchema)) updateDto: UpdateDoctorDto,
        @Req() req: Request,
    ) { 
        const doctor = this.doctorService.update(id, updateDto , req as any);
        return {
            statusCode: 201,
            message: 'Doctor updated successfully',
            doctor,
        }
    }

    @Delete(':id')
    @Roles(['admin', "doctor"])
    @UseGuards(AuthGuard)
    remove(@Param('id') id: string) {
        const doctor = this.doctorService.delete(id);
        return {
            statusCode: 201,
            message: 'Doctor deleted successfully',
            doctor,
        }
    }
    @Delete(':id')
    @Roles(['admin', "doctor"])
    @UseGuards(AuthGuard)
    findByEmailOrPhone(@Body('emailOrPhone') emailOrPhone: string) {
        const doctor = this.doctorService.findByEmailOrPhone(emailOrPhone);
        return {
            statusCode: 201,
            message: 'Doctor found successfully',
            doctor,
        }
    }
}
