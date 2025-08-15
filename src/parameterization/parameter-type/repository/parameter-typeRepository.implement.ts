import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { IParameterTypeRepository } from "./parameter-typeRepository.interface";
import { CreateParameterTypeDto } from "../dto/create-parameter-type.dto";
import { UpdateParameterTypeDto } from "../dto/update-parameter-type.dto";
import { ParameterType, ParameterTypeDocument } from "../schemas/parameter-type.schema";
import { InjectModel } from "@nestjs/mongoose";
import { PaginateModel, PaginateOptions, AggregatePaginateResult } from "mongoose";
import { Request } from 'express';
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class ParameterTypeRepositoryImpl implements IParameterTypeRepository {

    constructor(
        @InjectModel(ParameterType.name) private _parameterTypeModel: PaginateModel<ParameterTypeDocument>
    ) { }

    async create(createParameterTypeDto: CreateParameterTypeDto): Promise<ParameterType> {
        try {
            const createParameterType = new this._parameterTypeModel(createParameterTypeDto);
            return await createParameterType.save();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(request: Request): Promise<AggregatePaginateResult<ParameterType>> {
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
            return await this._parameterTypeModel.paginate(query, options);
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<ParameterType> {
        try {
            return await this._parameterTypeModel.findOne({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByCode(code: string): Promise<ParameterType> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${code}$`, 'i');
            return await this._parameterTypeModel.findOne({ code: caseInsensitiveQuery }).exec();
        } catch (error) {
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: 'Error interno en base de datos. Mensaje: ' + error });
        }
    }

    async findByName(name: string): Promise<ParameterType> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${name}$`, 'i');
            return await this._parameterTypeModel.findOne({ name: caseInsensitiveQuery }).exec();
        } catch (error) {
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: 'Error interno en base de datos. Mensaje: ' + error });
        }
    }

    async update(id: string, updateParameterTypeDto: UpdateParameterTypeDto): Promise<ParameterType> {
        try {
            return await this._parameterTypeModel.findOneAndUpdate({ _id: id }, updateParameterTypeDto, {
                new: true
            });
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async remove(id: string): Promise<ParameterType> {
        try {
            return await this._parameterTypeModel.findByIdAndRemove({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

}