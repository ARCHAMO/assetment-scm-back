import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';

export type MenuDocument = Menu & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class Menu extends Audit {

    @Prop({ required: true, unique: true, index: true })
    label: string;

    @Prop()
    icon: string;

    @Prop()
    routerLink: string;

    @Prop()
    permissions: string[];
}

export const MenuSchema = SchemaFactory.createForClass(Menu);

MenuSchema.plugin(mongoosePaginate);
MenuSchema.plugin(aggregatePaginate);