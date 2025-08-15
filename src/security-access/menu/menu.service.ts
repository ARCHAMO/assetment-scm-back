import { Inject, Injectable } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto';
import { IMENU_REPOSITORY, IMenuRepository } from './repository/menuRepository.interface';
import { UtilService } from '@SERVICES/utils.service';
import { ErrorManager } from '@UTILS/error.manager';
import { MenuResponseDto } from './dto/menu-response.dto';
import { AggregatePaginateResult } from 'mongoose';
import { Request } from 'express';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { ProfilesService } from '../profiles/profiles.service';
import { IActiveUser } from '../auth/interface/active-user.interface';
import { ERoles } from '@ENUM/roles.enum';

@Injectable()
export class MenuService {

  constructor(
    @Inject(IMENU_REPOSITORY)
    private readonly _menuRepository: IMenuRepository,
    private _profileService: ProfilesService,
    private _utilsService: UtilService
  ) { }

  async create(createMenuDto: CreateMenuDto): Promise<MenuResponseDto> {
    try {
      const exist = await this._menuRepository.findByUrl(createMenuDto.routerLink);
      if (exist && exist.routerLink !== '') {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El menu con esa url ya existe.' });
      }

      const createPermission = await this._menuRepository.create(createMenuDto);

      const response = await this._utilsService.convertSchemaToObjectDto(createPermission, MenuResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request, activeUser: IActiveUser): Promise<AggregatePaginateResult<MenuResponseDto>> {
    try {
      const query = { ...request.query };
      if (activeUser.profile !== ERoles.ADMIN) {
        query['customer_id'] = activeUser.customer_id;
      }

      if (activeUser.profile !== ERoles.ADMIN && activeUser.profile !== ERoles.OWNER) {
        query['status'] = activeUser.customer_id;
      }

      const result = await this._menuRepository.findAll(query);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, MenuResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<MenuResponseDto> {
    try {
      const result = await this._menuRepository.findById(id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El menu no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, MenuResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateMenuDto: UpdateMenuDto): Promise<MenuResponseDto> {
    try {

      let exist = await this._menuRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El menu no existe' });
      }

      if (updateMenuDto.routerLink !== '') {
        exist = await this._menuRepository.findByUrl(updateMenuDto.routerLink);
      } else {
        exist = await this._menuRepository.findByLabel(updateMenuDto.label);
      }

      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, MenuResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El menu con ese nombre ya existe.' });
      }

      const result = await this._menuRepository.update(id, updateMenuDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, MenuResponseDto);

      // Si el menu se edito correctamente entonces modificamos los perfiles que estén usando este menu para alterarlo también con los nuevos cambios
      if (response) {
        this._profileService.validateMenuProfiles(response, id);
      }

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<MenuResponseDto> {
    try {
      const exist = await this._menuRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El menu no existe' });
      }
      const result = await this._menuRepository.remove(id);
      const response = await this._utilsService.convertSchemaToObjectDto(result, MenuResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<MenuResponseDto> {
    try {
      const exist = await this._menuRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El permiso no existe' });
      }

      const updateDto: UpdateMenuDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._menuRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, MenuResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

}
