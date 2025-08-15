import mongoosePaginate from 'mongoose-paginate-v2';
import { Audit } from "@SCHEMAS/audit.schema";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type PermissionDocument = Permission & Document;

@Schema({ timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' } })
export class Permission extends Audit {

    @Prop({ required: true, unique: true, index: true })
    code: string;

    @Prop({ required: true, unique: true, index: true })
    name: string;

    @Prop()
    description: string;

}

export const PermissionSchema = SchemaFactory.createForClass(Permission);

PermissionSchema.plugin(mongoosePaginate);

