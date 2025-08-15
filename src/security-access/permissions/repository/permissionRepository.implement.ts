import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { PaginateModel, PaginateOptions, AggregatePaginateResult } from "mongoose";
import { Request } from 'express';
import { IPermissionRepository } from "./permissionRepository.interface";
import { Permission, PermissionDocument } from "../schemas/permission.schema";
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class PermissionRepositoryImpl implements IPermissionRepository {

    constructor(
        @InjectModel(Permission.name) private _permissionModel: PaginateModel<PermissionDocument>,
    ) { }

    async create(createPermissionDto: CreatePermissionDto): Promise<Permission> {
        try {
            const createPermissionType = new this._permissionModel(createPermissionDto);
            return await createPermissionType.save();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(request: Request): Promise<AggregatePaginateResult<Permission>> {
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
            return await this._permissionModel.paginate(query, options);
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<Permission> {
        try {
            return await this._permissionModel.findById({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByCode(code: string): Promise<Permission> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${code}$`, 'i');
            return await this._permissionModel.findOne({ code: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByName(name: string): Promise<Permission> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${name}$`, 'i');
            return await this._permissionModel.findOne({ name: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async update(id: string, updatePermissionDto: UpdatePermissionDto): Promise<Permission> {
        try {
            return await this._permissionModel.findOneAndUpdate({ _id: id }, updatePermissionDto, {
                new: true
            });
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async remove(id: string): Promise<Permission> {
        try {
            return await this._permissionModel.findByIdAndRemove({ _id: id }).exec();;
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }
}