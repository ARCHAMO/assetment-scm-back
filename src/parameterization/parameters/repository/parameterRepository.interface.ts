import { AggregatePaginateResult } from "mongoose";
import { CreateParameterDto } from "../dto/create-parameter.dto";
import { UpdateParameterDto } from "../dto/update-parameter.dto";
import { Parameter } from "../schemas/parameter.schema";

export const IPARAMETER_REPOSITORY = 'IParameterRepository';

export interface IParameterRepository {
    create(createParameterDto: CreateParameterDto): Promise<Parameter>;
    findAll(request: any): Promise<AggregatePaginateResult<Parameter>>;
    findById(id: string): Promise<Parameter | null>;
    findByCode(code: string): Promise<Parameter | null>;
    findByName(name: string): Promise<Parameter | null>;
    findByCodeTypeParameter(code: string): Promise<any | null>;
    update(id: string, updateParameterDto: UpdateParameterDto): Promise<Parameter>;
    remove(id: string): Promise<Parameter>;
}