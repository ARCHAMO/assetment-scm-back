import { UploadApiErrorResponse, UploadApiResponse } from 'cloudinary';

export type ICloudinaryResponse = UploadApiResponse | UploadApiErrorResponse;