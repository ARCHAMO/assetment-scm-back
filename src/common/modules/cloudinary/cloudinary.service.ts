import { Injectable } from '@nestjs/common';
import { v2 as cloudinary } from 'cloudinary';
import { ICloudinaryResponse } from 'src/common/interfaces/cloudinaryResponse.interface';
const streamifier = require('streamifier');

@Injectable()
export class CloudinaryService {
    
    async uploadFileAsync(file: Express.Multer.File, path: string = null, fileName: string = null): Promise<ICloudinaryResponse> {
        return new Promise<ICloudinaryResponse>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                },
            );

            streamifier.createReadStream(file.buffer).pipe(uploadStream);
        });
    }

    uploadFile(file: Express.Multer.File, folder: string = null, fileName: string = null): Promise<ICloudinaryResponse> {
        return new Promise<ICloudinaryResponse>((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    folder: folder,
                },
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                },
            );

            streamifier.createReadStream(file.buffer).pipe(uploadStream);
        });
    }
}