import { Inject, Injectable } from '@nestjs/common';
import { CreateTypeNotificationDto } from './dto/create-type-notification.dto';
import { UpdateTypeNotificationDto } from './dto/update-type-notification.dto';
import { ITYPENOTIFICATION_REPOSITORY, ITypeNotificationRepository } from './repository/typeNotificationRepository.interface';
import { ErrorManager } from '@UTILS/error.manager';
import { TypeNotification } from './schemas/type-notification.schema';
import { Request } from 'express';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { AggregatePaginateResult } from 'mongoose';
import { TypeNotificationResponseDto } from './dto/type-notification-response.dto';
import { UtilService } from '@SERVICES/utils.service';

@Injectable()
export class TypeNotificationsService {

  constructor(
    @Inject(ITYPENOTIFICATION_REPOSITORY)
    private readonly _typeNotificationRepository: ITypeNotificationRepository,
    private _utilsService: UtilService
  ) { }

  async create(createTypeNotificationDto: CreateTypeNotificationDto) {
    try {
      let exist: TypeNotification = await this._typeNotificationRepository.findByCode(createTypeNotificationDto.code);

      if (exist)
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de notificación con ese código ya existe.' });

      exist = await this._typeNotificationRepository.findByName(createTypeNotificationDto.name);
      if (exist)
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El tipo de notificación con ese nombre ya existe.' });

      const createTypeNotification: Promise<TypeNotification> = this._typeNotificationRepository.create(createTypeNotificationDto);
      return createTypeNotification;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request): Promise<AggregatePaginateResult<TypeNotificationResponseDto>> {
    try {
      const result = await this._typeNotificationRepository.findAll(request);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, TypeNotificationResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string) {
    try {
      const result: TypeNotification = await this._typeNotificationRepository.findById(id);
      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de notificación no existe' });
      }
      return result;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateTypeNotificationDto: UpdateTypeNotificationDto) {
    try {
      const exist: TypeNotification = await this._typeNotificationRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de notificación no existe' });
      }
      return await this._typeNotificationRepository.update(id, updateTypeNotificationDto);
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string) {
    try {
      return await await this._typeNotificationRepository.remove(id);
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, userId: string): Promise<TypeNotification> {
    try {
      const exist: TypeNotification = await this._typeNotificationRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El tipo de notificación no existe' });
      }

      const updateDto: UpdateTypeNotificationDto = {};

      switch (status) {
        case 'Activate':
          updateDto.status = EGeneralStatus.ACTIVATE;
          break;
        case 'Inactivate':
          updateDto.status = EGeneralStatus.INACTIVATE;
          break;
        default:
          break;
      }

      updateDto.deleteAt = status == 'Activate' ? null : new Date();
      updateDto.deleteUser_id = status == 'Activate' ? null : userId;
      return await this._typeNotificationRepository.update(id, updateDto);
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

}
