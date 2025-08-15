import { Audit } from '@SCHEMAS/audit.schema';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';
import moment from 'moment';

export type DoubleFactorAthorizationDocument = DoubleFactorAthorization & Document;

export enum EDoubleFactorAthorizationStatus {
    GENERATED = 'Generado',
    EXPIRED = 'Vencido',
    VALIDATED = 'Validado'
}

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class DoubleFactorAthorization extends Audit {

    @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'User' })
    user_id: string;

    @Prop({ required: true })
    generatedCode: string;

    @Prop({ required: true, default: () => moment().add(3, 'minutes').toDate() })
    expiratedDate: Date;

    @Prop({ required: true, default: EDoubleFactorAthorizationStatus.GENERATED })
    statusProcess: string;

    @Prop({ required: true, default: true })
    isValid: boolean;
}

export const DoubleFactorAthorizationSchema = SchemaFactory.createForClass(DoubleFactorAthorization);

DoubleFactorAthorizationSchema.plugin(mongoosePaginate);
DoubleFactorAthorizationSchema.plugin(aggregatePaginate);