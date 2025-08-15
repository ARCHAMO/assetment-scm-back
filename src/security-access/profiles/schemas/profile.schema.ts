import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { CreateMenuDto } from "src/security-access/menu/dto/create-menu.dto";
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type ProfileDocument = Profile & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class Profile extends Audit {

    @Prop({ required: true, unique: true, index: true, errorMessage: 'El código ya esta en uso' })
    code: string;

    @Prop({ required: true, unique: true, index: true, errorMessage: 'El nombre ya esta en uso' })
    name: string;

    @Prop()
    description: string;

    @Prop()
    isBase: boolean = false;

    @Prop()
    menu: CreateMenuDto[] = [];

}

export const ProfileSchema = SchemaFactory.createForClass(Profile);

ProfileSchema.index({ code: 1, customer_id: 1 })
ProfileSchema.index({ name: 1, customer_id: 1 })

ProfileSchema.plugin(mongoosePaginate);
ProfileSchema.plugin(aggregatePaginate);