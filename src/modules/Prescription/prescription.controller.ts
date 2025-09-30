import { Controller, Post, Get, Param, Patch, Delete, Body, UseGuards, Req } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createPrescriptionSchema, updatePrescriptionSchema } from './validation/prescription.joi';
import { CreatePrescriptionDto, UpdatePrescriptionDto } from './validation/prescription.dto';
import { AuthGuard } from 'src/guard/auth/auth.guard';
import { Roles } from 'src/decorator/roles/roles.decorator';


@Controller('prescriptions')
export class PrescriptionController {
    constructor(private readonly prescriptionService: PrescriptionService) { }

    @Post()
    @Roles(['doctor', "admin"])
    @UseGuards(AuthGuard)
    async create(
        @Body(new JoiValidationPipe(createPrescriptionSchema)) body: CreatePrescriptionDto,
    ) {
        return this.prescriptionService.create(body);
    }

    @Get()
    @Roles(['doctor', "admin"])
    @UseGuards(AuthGuard)
    async findAll() {
        return this.prescriptionService.findAll();
    }

    @Get(':id')
    @Roles(['doctor', "admin"])
    @UseGuards(AuthGuard)
    async findOne(@Param('id') id: string) {
        return this.prescriptionService.findOne(id);
    }

    @Patch(':id')
    @Roles(['doctor', "admin"])
    @UseGuards(AuthGuard)
    async update(
        @Param('id') id: string,
        @Body(new JoiValidationPipe(updatePrescriptionSchema)) body: UpdatePrescriptionDto,
        @Req() req
    ) {
        return this.prescriptionService.update(id, body, req);
    }

    @Delete(':id')
    @Roles(['doctor', "admin"])
    @UseGuards(AuthGuard)
    async remove(@Param('id') id: string, @Req() req: Request) {
        return this.prescriptionService.remove(id, req);
    }
}
