import { AggregatePaginateResult } from "mongoose";
import { CreateParameterTypeDto } from "../dto/create-parameter-type.dto";
import { UpdateParameterTypeDto } from "../dto/update-parameter-type.dto";
import { ParameterType } from "../schemas/parameter-type.schema";
import { Request } from 'express';

export const IPARAMETERTYPE_REPOSITORY = 'IParameterTypeRepository';

export interface IParameterTypeRepository {
    create(createParameterTypeDto: CreateParameterTypeDto): Promise<ParameterType>;
    findAll(request: Request): Promise<AggregatePaginateResult<ParameterType>>;
    findById(id: string): Promise<ParameterType>;
    findByCode(code: string): Promise<ParameterType>;
    findByName(name: string): Promise<ParameterType>;
    update(id: string, updateParameterTypeDto: UpdateParameterTypeDto): Promise<ParameterType>;
    remove(id: string): Promise<ParameterType>;
}