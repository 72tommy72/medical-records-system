import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { createAppointmentSchema, updateAppointmentSchema } from './validation/appointment.joi';
import { CreateAppointmentDto, UpdateAppointmentDto } from './validation/appointment.dto';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { AppointmentService } from './appointment.service';
import { AuthGuard } from 'src/guard/auth/auth.guard';
import { Request } from 'express';
import { Roles } from 'src/decorator/roles/roles.decorator';

@Controller('appointments')
export class AppointmentController {
    constructor(private readonly appointmentService: AppointmentService) { }

    // 📌 Create new appointment
    @Post()
    @UseGuards(AuthGuard)
    create(
        @Body(new JoiValidationPipe(createAppointmentSchema)) createDto: CreateAppointmentDto,
    ) {
        const appointment = this.appointmentService.create(createDto);
        return {
            statusCode: 201,
            message: 'Appointment created successfully',
            appointment,
        }
    }

    // 📌 Get all appointments
    @Get()
    findAll() {
        const appointments = this.appointmentService.findAll();
        return {
            statusCode: 200,
            message: 'Appointments retrieved successfully',
            appointments,
        }
    }

    // 📌 Get single appointment by ID
    @Get(':id')
    findOne(@Param('id') id: string) {
        const appointment = this.appointmentService.findOne(id);
        return {
            statusCode: 200,
            message: 'Appointment retrieved successfully',
            appointment,
        }
    }

    // 📌 Update appointment status/date
    @Patch(':id')
    @Roles(['admin', "patient"])
    @UseGuards(AuthGuard)
    update(
        @Param('id') id: string,
        @Req() req: Request,
        @Body(new JoiValidationPipe(updateAppointmentSchema)) updateDto: UpdateAppointmentDto,
    ) {
        const updateAppointment = this.appointmentService.update(id, updateDto, req);
        return {
            statusCode: 200,
            message: 'Appointment updated successfully',
            updateAppointment,
        }
    }

    // 📌 Delete appointment
    @Delete(':id')
    @Roles(['admin', "patient"])
    @UseGuards(AuthGuard)
    remove(
        @Param('id') id: string,
        @Req() req: Request
    ) {
        const deleted = this.appointmentService.remove(id, req);
        return {
            statusCode: 200,
            message: 'Appointment deleted successfully',
            deleted,
        }
    }


}
