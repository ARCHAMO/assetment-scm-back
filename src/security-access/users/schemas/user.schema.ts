import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose from "mongoose";
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type UserDocument = User & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class User extends Audit {

    @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'Parameter' })
    typeIdentification_id: string;

    @Prop({ required: true, unique: true })
    identification: string;

    @Prop({ required: true })
    fullName: string;

    @Prop({ required: false })
    firstName: string;

    @Prop()
    secondName: string;

    @Prop({ required: false })
    surname: string;

    @Prop()
    secondSurname: string;

    @Prop()
    address: string;

    @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'Parameter' })
    indicativoMobile_id: string

    @Prop()
    mobile: string;

    @Prop({ required: true, unique: true })
    email: string;

    @Prop({ required: true, unique: true, select: false })
    password: string;

    @Prop()
    avatarURL: string;

    @Prop({ required: true, type: mongoose.Schema.Types.ObjectId, ref: 'Profile' })
    profile_id: string;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.index({ identification: 1, customer_id: 1 });
UserSchema.index({ email: 1, customer_id: 1 });

UserSchema.plugin(aggregatePaginate);
