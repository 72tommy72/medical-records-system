import { Controller, Post, Get, Param, Patch, Delete, Body, Req, UseGuards } from '@nestjs/common';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createPatientSchema, updatePatientSchema } from './validation/patient.joi';
import { CreatePatientDto, UpdatePatientDto } from './validation/patient.dto';
import { PatientService } from './patient.service';
import { AuthGuard } from 'src/guard/auth/auth.guard';
import { Roles } from 'src/decorator/roles/roles.decorator';


@Controller('patients')
export class PatientController {
    constructor(private readonly patientService: PatientService) { }

    @Post()
    @UseGuards(AuthGuard)
    async create(
        @Body(new JoiValidationPipe(createPatientSchema)) body: CreatePatientDto,
    ) {
        const patient = await this.patientService.create(body);
        return {
            statusCode: 201,
            message: 'Patient created successfully',
            patient,
        };
    }

    @Get()
    async findAll() {
        const patients = await this.patientService.findAll();
        return {
            statusCode: 200,
            message: 'Patients retrieved successfully',
            patients,
        };
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        const patient = await this.patientService.findOne(id);
        return {
            statusCode: 200,
            message: 'Patient retrieved successfully',
            patient,
        };
    }

    @Patch(':id')
    @Roles(['admin', 'patient'])
    @UseGuards(AuthGuard)
    async update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updatePatientSchema)) body: UpdatePatientDto,
        @Req() req: Request,
    ) {
        const patient = await this.patientService.update(id, body, req);
        return {
            statusCode: 200,
            message: 'Patient updated successfully',
            patient,
        };
    }

    @Delete(':id')
    @Roles(['admin', 'patient'])
    @UseGuards(AuthGuard)
    async remove(@Param('id') id: string) {
        const patient = await this.patientService.remove(id);
        return {
            statusCode: 200,
            message: 'Patient deleted successfully',
            patient,
        };
    }
}
