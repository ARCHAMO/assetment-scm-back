import { Inject, Injectable } from '@nestjs/common';
import { CreateParameterTypeDto } from './dto/create-parameter-type.dto';
import { UpdateParameterTypeDto } from './dto/update-parameter-type.dto';
import { IPARAMETERTYPE_REPOSITORY, IParameterTypeRepository } from './repository/parameter-typeRepository.interface';
import { Request } from 'express';
import { ParameterType } from './schemas/parameter-type.schema';
import { ErrorManager } from '@UTILS/error.manager';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { AggregatePaginateResult } from 'mongoose';
import { ParameterTypeResponseDto } from './dto/parameter-type-response.dto';
import { UtilService } from '@SERVICES/utils.service';

@Injectable()
export class ParameterTypeService {

  constructor(
    @Inject(IPARAMETERTYPE_REPOSITORY)
    private readonly _parameterTypeRepository: IParameterTypeRepository,
    private readonly _utilsService: UtilService
  ) { }

  async create(createParameterTypeDto: CreateParameterTypeDto): Promise<ParameterTypeResponseDto> {
    try {
      createParameterTypeDto.code = createParameterTypeDto.code.toUpperCase();

      let exist = await this._parameterTypeRepository.findByCode(createParameterTypeDto.code);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de parámetro con ese código ya existe.' });
      }

      exist = await this._parameterTypeRepository.findByName(createParameterTypeDto.name);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de parámetro con ese nombre ya existe.' });
      }

      const createParameterType = await this._parameterTypeRepository.create(createParameterTypeDto);

      const response = await this._utilsService.convertSchemaToObjectDto(createParameterType, ParameterTypeResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request): Promise<AggregatePaginateResult<ParameterTypeResponseDto>> {
    try {
      const result = await this._parameterTypeRepository.findAll(request);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, ParameterTypeResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<ParameterTypeResponseDto> {
    try {
      const result: ParameterType = await this._parameterTypeRepository.findById(id);
      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de parámetro no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterTypeResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateParameterTypeDto: UpdateParameterTypeDto): Promise<ParameterTypeResponseDto> {
    try {
      updateParameterTypeDto.code = updateParameterTypeDto.code.toUpperCase();

      let exist = await this._parameterTypeRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de parámetro no existe' });
      }

      exist = await this._parameterTypeRepository.findByCode(updateParameterTypeDto.code);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ParameterTypeResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de parámetro con ese código ya existe.' });
      }

      exist = await this._parameterTypeRepository.findByName(updateParameterTypeDto.name);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ParameterTypeResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de parámetro con ese nombre ya existe.' });
      }

      const result = await this._parameterTypeRepository.update(id, updateParameterTypeDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterTypeResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<ParameterTypeResponseDto> {
    try {
      const exist = await this._parameterTypeRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de parámetro no existe' });
      }
      const result = await this._parameterTypeRepository.remove(id);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterTypeResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<ParameterTypeResponseDto> {
    try {
      const exist = await this._parameterTypeRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de parámetro no existe' });
      }

      const updateDto: UpdateParameterTypeDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._parameterTypeRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterTypeResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }
}
