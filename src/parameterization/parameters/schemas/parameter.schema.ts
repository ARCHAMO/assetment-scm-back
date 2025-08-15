import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type ParameterDocument = Parameter & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class Parameter extends Audit {

    @Prop({ required: true, unique: true, index: true, errorMessage: 'El código ya esta en uso' })
    code: string;

    @Prop({ required: true, unique: true, index: true, errorMessage: 'El nombre ya esta en uso' })
    name: string;

    @Prop()
    description: string;

    @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'ParameterType' })
    parameterType_id: string;
}

export const ParameterSchema = SchemaFactory.createForClass(Parameter);

ParameterSchema.plugin(mongoosePaginate);
ParameterSchema.plugin(aggregatePaginate);