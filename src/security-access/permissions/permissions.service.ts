import { Inject, Injectable } from '@nestjs/common';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { IPERMISSION_REPOSITORY, IPermissionRepository } from './repository/permissionRepository.interface';
import { ErrorManager } from '@UTILS/error.manager';
import { AggregatePaginateResult } from 'mongoose';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { Request } from 'express';
import { PermissionResponseDto } from './dto/permission-response.dto';
import { UtilService } from '@SERVICES/utils.service';

@Injectable()
export class PermissionsService {

  constructor(
    @Inject(IPERMISSION_REPOSITORY)
    private readonly _permissionRepository: IPermissionRepository,
    private _utilsService: UtilService
  ) { }

  async create(createPermissionDto: CreatePermissionDto): Promise<PermissionResponseDto> {
    try {
      createPermissionDto.code = createPermissionDto.code.toUpperCase();
      createPermissionDto.name = createPermissionDto.name.toUpperCase();

      let exist = await this._permissionRepository.findByCode(createPermissionDto.code);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El permiso con ese código ya existe.' });
      }

      exist = await this._permissionRepository.findByName(createPermissionDto.name);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El permiso con ese nombre ya existe.' });
      }

      const createPermission = await this._permissionRepository.create(createPermissionDto);

      const response = await this._utilsService.convertSchemaToObjectDto(createPermission, PermissionResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request): Promise<AggregatePaginateResult<PermissionResponseDto>> {
    try {
      const result = await this._permissionRepository.findAll(request);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, PermissionResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<PermissionResponseDto> {
    try {
      const result = await this._permissionRepository.findById(id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El permiso no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, PermissionResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updatePermissionDto: UpdatePermissionDto): Promise<PermissionResponseDto> {
    try {
      updatePermissionDto.code = updatePermissionDto.code.toUpperCase();
      updatePermissionDto.name = updatePermissionDto.name.toUpperCase();

      let exist = await this._permissionRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El permiso no existe' });
      }

      exist = await this._permissionRepository.findByCode(updatePermissionDto.code);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, PermissionResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El permiso con ese código ya existe.' });
      }

      exist = await this._permissionRepository.findByName(updatePermissionDto.name);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, PermissionResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El permiso con ese nombre ya existe.' });
      }

      const result = await this._permissionRepository.update(id, updatePermissionDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, PermissionResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<PermissionResponseDto> {
    try {
      const exist = await this._permissionRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El permiso no existe' });
      }
      const result = await this._permissionRepository.remove(id);
      const response = await this._utilsService.convertSchemaToObjectDto(result, PermissionResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<PermissionResponseDto> {
    try {
      const exist = await this._permissionRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El permiso no existe' });
      }

      const updateDto: UpdatePermissionDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._permissionRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, PermissionResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

}
