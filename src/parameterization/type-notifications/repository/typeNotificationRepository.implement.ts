import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model, PaginateModel, PaginateOptions, AggregatePaginateResult } from "mongoose";
import { Request } from 'express';
import { ITypeNotificationRepository } from "./typeNotificationRepository.interface";
import { TypeNotification, TypeNotificationDocument } from "../schemas/type-notification.schema";
import { CreateTypeNotificationDto } from "../dto/create-type-notification.dto";
import { UpdateTypeNotificationDto } from "../dto/update-type-notification.dto";
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class TypeNotificationRepositoryImpl implements ITypeNotificationRepository {

    constructor(
        @InjectModel(TypeNotification.name) private _typeNotificationModel: PaginateModel<TypeNotificationDocument>
    ) { }

    async create(createTypeNotificationDto: CreateTypeNotificationDto): Promise<TypeNotification> {
        const createParameterType = new this._typeNotificationModel(createTypeNotificationDto);
        return await createParameterType.save();
    }

    async findAll(request: Request): Promise<AggregatePaginateResult<TypeNotification>> {
        try {
            const limit = request.query.limit || 10;
            const page = request.query.page || 1;

            const query = {

            };

            const options: PaginateOptions = {
                select: [],
                limit: parseInt(limit.toString()),
                page: parseInt(page.toString()),
            };
            return await this._typeNotificationModel.paginate(query, options);
        } catch (error) {
            console.log(error.message);
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<TypeNotification> {
        return await this._typeNotificationModel.findOne({ _id: id }).exec();
    }

    async findByCode(code: string): Promise<TypeNotification> {
        return await this._typeNotificationModel.findOne({ code }).exec();
    }

    async findByName(name: string): Promise<TypeNotification> {
        return await this._typeNotificationModel.findOne({ name }).exec();
    }

    async update(id: string, updateCreateParameterDto: UpdateTypeNotificationDto): Promise<TypeNotification> {
        return await this._typeNotificationModel.findOneAndUpdate({ _id: id }, updateCreateParameterDto, {
            new: true
        });
    }

    async remove(id: string): Promise<TypeNotification> {
        return await this._typeNotificationModel.findByIdAndRemove({ _id: id }).exec();
    }

}