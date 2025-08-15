import { Inject, Injectable } from '@nestjs/common';
import { IPROFILE_REPOSITORY, IProfileRepository } from './repository/profileRepository.interface';
import { UtilService } from '@SERVICES/utils.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { ProfileResponseDto } from './dto/profile-response.dto';
import { ErrorManager } from '@UTILS/error.manager';
import { AggregatePaginateResult } from 'mongoose';
import { Request } from 'express';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { MenuResponseDto } from '../menu/dto/menu-response.dto';
import { RequestQueryDto } from '@DTOs/request-query.dto';
import { IActiveUser } from '../auth/interface/active-user.interface';
import { ERoles } from '@ENUM/roles.enum';

@Injectable()
export class ProfilesService {

  constructor(
    @Inject(IPROFILE_REPOSITORY)
    private readonly _profileRepository: IProfileRepository,
    private _utilsService: UtilService
  ) { }

  async create(createProfileDto: CreateProfileDto): Promise<ProfileResponseDto> {
    try {
      createProfileDto.code = createProfileDto.code.toUpperCase();
      // createProfileDto.name = createProfileDto.name.toUpperCase();

      let exist = await this._profileRepository.findByCode(createProfileDto.code, createProfileDto.customer_id);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El perfil con ese código ya existe.' });
      }

      exist = await this._profileRepository.findByName(createProfileDto.name, createProfileDto.customer_id);
      if (exist) {
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El perfil con ese nombre ya existe.' });
      }

      const createProfile = await this._profileRepository.create(createProfileDto);

      const response = await this._utilsService.convertSchemaToObjectDto(createProfile, ProfileResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request, activeUser: IActiveUser): Promise<AggregatePaginateResult<ProfileResponseDto>> {
    try {
      const query = { ...request.query };
      if (activeUser.profile !== ERoles.ADMIN) {
        query['customer_id'] = activeUser.customer_id;
      }

      if (activeUser.profile !== ERoles.ADMIN && activeUser.profile !== ERoles.OWNER) {
        query['status'] = activeUser.customer_id;
      }

      const result = await this._profileRepository.findAll(query);
      const response = await this._utilsService.convertSchemaToArrayPaginateDto(result, ProfileResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<ProfileResponseDto> {
    try {
      const result = await this._profileRepository.findById(id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByName(name: string, customer_id: string): Promise<ProfileResponseDto> {
    try {
      const result = await this._profileRepository.findByName(name, customer_id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByCode(code: string, customer_id: string): Promise<ProfileResponseDto> {
    try {
      const result = await this._profileRepository.findByCode(code, customer_id);

      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateProfileDto: UpdateProfileDto): Promise<ProfileResponseDto> {
    try {
      updateProfileDto.code = updateProfileDto.code.toUpperCase();
      // updateProfileDto.name = updateProfileDto.name.toUpperCase();

      let exist = await this._profileRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }

      exist = await this._profileRepository.findByCode(updateProfileDto.code, updateProfileDto.customer_id);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ProfileResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El perfil con ese código ya existe.' });
      }

      exist = await this._profileRepository.findByName(updateProfileDto.name, updateProfileDto.customer_id);
      if (exist) {
        const response = await this._utilsService.convertSchemaToObjectDto(exist, ProfileResponseDto);
        if (response._id.toString() !== id)
          throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El perfil con ese nombre ya existe.' });
      }

      const result = await this._profileRepository.update(id, updateProfileDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<ProfileResponseDto> {
    try {
      const exist = await this._profileRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }
      const result = await this._profileRepository.remove(id);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<ProfileResponseDto> {
    try {
      const exist = await this._profileRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El perfil no existe' });
      }

      const updateDto: UpdateProfileDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._profileRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, ProfileResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async validateMenuProfiles(menuEdit: MenuResponseDto, id: string) {
    const request: RequestQueryDto = {
      limit: 100000000,
      page: 1
    }
    const response = await this._profileRepository.findAll(request);
    const arrayProfiles = (await this._utilsService.convertSchemaToArrayPaginateDto(response, ProfileResponseDto)).docs;

    for (let indexP = 0; indexP < arrayProfiles.length; indexP++) {
      const profile = arrayProfiles[indexP];
      const newMenu = await this.findAndModifyMenu(profile.menu, menuEdit, id);
      profile.menu = newMenu;
      this._profileRepository.update(profile._id, profile);
    }
  }

  async findAndModifyMenu(menuProfile: MenuResponseDto[], menuEdit: MenuResponseDto, id: string): Promise<MenuResponseDto[]> {
    // Crea una copia del arreglo de menús
    const modifiedMenu = [...menuProfile];

    // Función auxiliar recursiva para modificar el menú
    const modifyMenuRecursive = (menuItems: any[]): any[] => {
      return menuItems.map(item => {
        if (item._id === id) {
          // Modifica los valores del nodo encontrado
          const objEdit = {
            label: menuEdit.label,
            icon: menuEdit.icon,
            routerLink: menuEdit.routerLink,
            items: menuEdit.items,
            permissions: menuEdit.permissions
          };
          return { ...item, ...objEdit };
        } else if (item.items && item.items.length > 0) {
          // Llamada recursiva si el nodo tiene hijos
          return { ...item, items: modifyMenuRecursive(item.items) };
        }
        return item; // Si no se realiza ninguna modificación, retorna el mismo nodo
      });
    };

    // Llama a la función recursiva para modificar el menú
    return modifyMenuRecursive(modifiedMenu);
  }

}
