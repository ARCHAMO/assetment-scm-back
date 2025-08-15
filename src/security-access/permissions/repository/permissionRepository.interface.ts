import { AggregatePaginateResult } from "mongoose";
import { Request } from 'express';
import { CreatePermissionDto } from "../dto/create-permission.dto";
import { UpdatePermissionDto } from "../dto/update-permission.dto";
import { Permission } from "../schemas/permission.schema";

export const IPERMISSION_REPOSITORY = 'IPermissionRepository';

export interface IPermissionRepository {
    create(createPermissionDto: CreatePermissionDto): Promise<Permission>;
    findAll(request: Request): Promise<AggregatePaginateResult<Permission>>;
    findById(id: string): Promise<Permission | null>;
    findByCode(code: string): Promise<Permission | null>;
    findByName(name: string): Promise<Permission | null>;
    update(id: string, updatePermissionDto: UpdatePermissionDto): Promise<Permission>;
    remove(id: string): Promise<Permission>;
}