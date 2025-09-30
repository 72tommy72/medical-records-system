    import { Controller, Post, Get, Param, Body, Patch, Delete, UseGuards } from '@nestjs/common';
    import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
    import { createMedicalVisitSchema, updateMedicalVisitSchema } from './validation/medicalVisit.joi';
    import { CreateMedicalVisitDto, UpdateMedicalVisitDto } from './validation/medicalVisit.dto';
    import { MedicalVisitService } from './medical-visit.service';
    import { AuthGuard } from 'src/guard/auth/auth.guard';

    @Controller('medical-visits')
    export class MedicalVisitController {
        constructor(private readonly medicalVisitService: MedicalVisitService) { }

        @Post()
        @UseGuards(AuthGuard)
        async create(
            @Body(new JoiValidationPipe(createMedicalVisitSchema)) body: CreateMedicalVisitDto,
        ) {
            const createdMedicalVisit = await this.medicalVisitService.create(body);
            return {
                statusCode: 201,
                message: 'Medical visit created successfully',
                data: createdMedicalVisit,
            };
        }

        @Get()
        @UseGuards(AuthGuard)
        async findAll() {
            const medicalVisits = await this.medicalVisitService.findAll();
            return {
                statusCode: 200,
                message: 'Medical visits retrieved successfully',
                data: medicalVisits,
            };
        }

        @Get(':id')
        @UseGuards(AuthGuard)
        async findOne(@Param('id') id: string) {
            const medicalVisit = await this.medicalVisitService.findOne(id);
            return {
                statusCode: 200,
                message: 'Medical visit retrieved successfully',
                data: medicalVisit,
            };
        }

        @Patch(':id')
        @UseGuards(AuthGuard)
        async update(
            @Param('id') id: string,
            @Body(new JoiValidationPipe(updateMedicalVisitSchema)) body: UpdateMedicalVisitDto,
        ) {
            const updatedMedicalVisit = await this.medicalVisitService.update(id, body);
            return {
                statusCode: 200,
                message: 'Medical visit updated successfully',
                data: updatedMedicalVisit,
            };
        }

        @Delete(':id')
        @UseGuards(AuthGuard)
        async remove(@Param('id') id: string) {
            return this.medicalVisitService.remove(id);
        }
    }
