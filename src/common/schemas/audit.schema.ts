import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { EGeneralStatus } from '../enum/general-status.enum';
import mongoose from 'mongoose';

@Schema()
export class Audit {

    @Prop({ required: true, default: new Date() })
    createdAt: Date;

    @Prop({ required: true, default: new Date() })
    updatedAt: Date;

    @Prop()
    deleteAt: Date;

    @Prop({ required: false, type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    createdUser_id: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    updateUser_id: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    deleteUser_id: string;

    @Prop()
    observationDelete: string;

    @Prop({ required: true, default: EGeneralStatus.ACTIVATE })
    status: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Customer' })
    customer_id: string;

}

export const AuditSchema = SchemaFactory.createForClass(Audit);
