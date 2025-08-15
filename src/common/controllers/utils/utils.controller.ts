import { Body, Controller, FileTypeValidator, MaxFileSizeValidator, ParseFilePipe, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from 'src/common/modules/cloudinary/cloudinary.service';

@Controller('utils')
export class UtilsController {

    constructor(
        private readonly _cloudinaryService: CloudinaryService
    ) { }

    @Post('upload-file')
    @UseInterceptors(FileInterceptor('file'))
    uploadImage(
        @UploadedFile(
            new ParseFilePipe({
                validators: [
                    new MaxFileSizeValidator({ maxSize: 1024 * 1024 * 4 }),
                    new FileTypeValidator({ fileType: '.(png|jpeg|jpg|pdf)' }),
                ]
            }),
        ) file: Express.Multer.File,
        @Body() dataFile: { fileName: string, path: string }
    ) {
        return this._cloudinaryService.uploadFile(file, dataFile.path, dataFile.fileName);
    }

}
