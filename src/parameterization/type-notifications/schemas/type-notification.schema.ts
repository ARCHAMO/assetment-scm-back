import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type TypeNotificationDocument = TypeNotification & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class TypeNotification extends Audit {

    @Prop({ required: true, unique: true })
    code: string;

    @Prop({ required: true, unique: true })
    name: string;

    @Prop()
    description: string;

    @Prop({ required: true, default: false })
    selected: boolean
}

export const TypeNotificationSchema = SchemaFactory.createForClass(TypeNotification);

TypeNotificationSchema.plugin(mongoosePaginate);
TypeNotificationSchema.plugin(aggregatePaginate);