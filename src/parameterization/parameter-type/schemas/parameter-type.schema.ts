import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type ParameterTypeDocument = ParameterType & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class ParameterType extends Audit {

    @Prop({ required: true, unique: true })
    code: string;

    @Prop({ required: true, unique: true })
    name: string;

    @Prop()
    description: string;
}

export const ParameterTypeSchema = SchemaFactory.createForClass(ParameterType);

ParameterTypeSchema.plugin(mongoosePaginate);
ParameterTypeSchema.plugin(aggregatePaginate);