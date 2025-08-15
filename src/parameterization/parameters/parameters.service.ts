import { Inject, Injectable } from '@nestjs/common';
import { CreateParameterDto } from './dto/create-parameter.dto';
import { UpdateParameterDto } from './dto/update-parameter.dto';
import { Parameter } from './schemas/parameter.schema';
import { IPARAMETER_REPOSITORY, IParameterRepository } from './repository/parameterRepository.interface';
import { Request } from 'express';
import { ErrorManager } from '@UTILS/error.manager';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { ParameterTypeService } from '../parameter-type/parameter-type.service';
import { AggregatePaginateResult } from 'mongoose';
import { UtilService } from '@SERVICES/utils.service';
import { ParameterResponseDto } from './dto/parameter-response.dto';
import { ERoles } from '@ENUM/roles.enum';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';

@Injectable()
export class ParametersService {

  constructor(
    @Inject(IPARAMETER_REPOSITORY)
    private readonly _parameterRepository: IParameterRepository,
    private readonly _parameterTypeService: ParameterTypeService,
    private readonly _utilsService: UtilService
  ) { }

  async create(createParameterDto: CreateParameterDto): Promise<ParameterResponseDto> {
    try {
      createParameterDto.code = createParameterDto.code.toUpperCase();

      let exist = await this._parameterRepository.findByCode(createParameterDto.code);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El parámetro con ese código ya existe.' });
      }

      exist = await this._parameterRepository.findByName(createParameterDto.name);
      if (exist && exist.name.toUpperCase() === createParameterDto.name.toUpperCase()) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El parámetro con ese nombre ya existe.' });
      }

      // Validamos que el tipo de parámetro si exista.
      await this._parameterTypeService.findById(createParameterDto.parameterType_id);

      const createParameter: Parameter = await this._parameterRepository.create(createParameterDto);
      const response = await this._utilsService.convertSchemaToObjectDto(createParameter, ParameterResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request, activeUser: IActiveUser): Promise<AggregatePaginateResult<ParameterResponseDto>> {
    try {
      let query = { ...request.query };
      if (activeUser.profile !== ERoles.ADMIN) {
        query = { ...query, customer_id: activeUser.customer_id };
      }
      const result = await this._parameterRepository.findAll(query);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, ParameterResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByCodeTypeParameter(code: string): Promise<ParameterResponseDto> {
    try {
      const result = await this._parameterRepository.findByCodeTypeParameter(code);
      return result;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<ParameterResponseDto> {
    try {
      const result = await this._parameterRepository.findById(id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El parámetro no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateParameterDto: UpdateParameterDto): Promise<ParameterResponseDto> {
    try {
      updateParameterDto.code = updateParameterDto.code.toUpperCase();

      let exist: Parameter = await this._parameterRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El parámetro no existe' });
      }

      exist = await this._parameterRepository.findByCode(updateParameterDto.code);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ParameterResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El parámetro con ese código ya existe.' });
      }

      exist = await this._parameterRepository.findByName(updateParameterDto.name);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ParameterResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El parámetro con ese nombre ya existe.' });
      }

      const result = await this._parameterRepository.update(id, updateParameterDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<ParameterResponseDto> {
    try {
      const exist = await this._parameterRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El parámetro no existe' });
      }
      const result = await await this._parameterRepository.remove(id);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<ParameterResponseDto> {
    try {
      const exist: Parameter = await this._parameterRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El parámetro no existe' });
      }

      const updateDto: UpdateParameterDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._parameterRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ParameterResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

}
