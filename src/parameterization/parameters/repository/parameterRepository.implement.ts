import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { PaginateModel, PaginateOptions, AggregatePaginateResult } from "mongoose";
import { Parameter, ParameterDocument } from "../schemas/parameter.schema";
import { IParameterRepository } from "./parameterRepository.interface";
import { CreateParameterDto } from "../dto/create-parameter.dto";
import { UpdateParameterDto } from "../dto/update-parameter.dto";
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class ParameterRepositoryImpl implements IParameterRepository {

    constructor(
        @InjectModel(Parameter.name) private _parameterModel: PaginateModel<ParameterDocument>
    ) { }

    async create(createParameterDto: CreateParameterDto): Promise<Parameter> {
        try {
            const createParameterType = new this._parameterModel(createParameterDto);
            return await createParameterType.save();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(request: any): Promise<AggregatePaginateResult<Parameter>> {
        try {
            const limit = request.limit || 10;
            const page = request.page || 1;

            const query = {

            };

            const options: PaginateOptions = {
                select: [],
                limit: parseInt(limit.toString()),
                page: parseInt(page.toString()),
            };
            return await this._parameterModel.paginate(query, options);
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<Parameter> {
        try {
            return await this._parameterModel.findById({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByCode(code: string): Promise<Parameter> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${code}$`, 'i');
            return await this._parameterModel.findOne({ code: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByName(name: string): Promise<Parameter> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${name}$`, 'i');
            return await this._parameterModel.findOne({ name: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByCodeTypeParameter(code: string): Promise<any> {
        try {
            const result = await this._parameterModel.aggregate([
                {
                    $lookup: {
                        from: "parametertypes",
                        localField: "parameterType_id",
                        foreignField: "_id",
                        as: "types"
                    }
                },
                {
                    $match: {
                        "types.code": code
                    }
                },
                {
                    $project: {
                        "_id": 1,
                        "code": 1,
                        "name": 1,
                        "description": 1,
                        "parameterType_id": 1
                    }
                }
            ]).exec();
            return result;
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async update(id: string, updateParameterDto: UpdateParameterDto): Promise<Parameter> {
        try {
            return await this._parameterModel.findOneAndUpdate({ _id: id }, updateParameterDto, {
                new: true
            });
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async remove(id: string): Promise<Parameter> {
        try {
            return await this._parameterModel.findByIdAndRemove({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

}