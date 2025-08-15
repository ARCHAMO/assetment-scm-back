import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Audit } from './audit.schema';
import { EProcess } from '@ENUM/process.enum';

@Schema()
export class Attachments extends Audit {

    @Prop({ required: true })
    urlResource: string;

    @Prop({ required: true })
    fileName: string;

    @Prop({ required: true })
    fileNameSystem: string;

    @Prop({ required: false })
    fileExtension: string;

    @Prop({ required: false })
    fileSize: number;

    @Prop({ required: true })
    process: EProcess;

    @Prop({ required: true })
    processRegister_id: string;

}

export const AttachmentsSchema = SchemaFactory.createForClass(Attachments);
