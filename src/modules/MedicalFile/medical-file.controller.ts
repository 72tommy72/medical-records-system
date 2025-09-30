import {
    Controller,
    Post,
    Get,
    Param,
    Delete,
    UseInterceptors,
    UploadedFile,
    Body,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

import { MedicalFileService } from './medical-file.service';
import { JoiValidationPipe } from 'src/pipes/joi-vaildation-pipe/joi-vaildation-pipe.pipe';
import { createMedicalFileSchema } from './validation/medicalFile.joi';
import { CreateMedicalFileDto } from './validation/medicalFile.dto';
import { uploadBufferToCloudinary } from 'src/Utils/cloudinary';
import { multerOptions } from 'src/Utils/multer';


@Controller('medical-files')
export class MedicalFileController {
    constructor(private readonly medicalFileService: MedicalFileService) { }

    // Upload file with patient + visit
    @Post()
    @UseInterceptors(FileInterceptor('file', multerOptions))
    async upload(
        @UploadedFile() file: Express.Multer.File,
        @Body(new JoiValidationPipe(createMedicalFileSchema)) body: CreateMedicalFileDto,
    ) {
        const uploaded = await uploadBufferToCloudinary(file.buffer, 'clinic/medical-files');

        return this.medicalFileService.create({
            ...body,
            fileUrl: uploaded.secure_url,
            fileType: file.mimetype,
        });
    }

    @Get()
    findAll() {
        return this.medicalFileService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.medicalFileService.findOne(id);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.medicalFileService.remove(id);
    }
}
