import { Inject, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { IUSER_REPOSITORY, IUserRepository } from './repository/userRepository.interface';
import { User } from './schemas/user.schema';
import { Request } from 'express';
import { UtilService } from '@SERVICES/utils.service';
import { ErrorManager } from '@UTILS/error.manager';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { ERoles } from '@ENUM/roles.enum';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';
import { AggregatePaginateResult } from 'mongoose';
import { JoinTableUserResponseDto } from './dto/joinTable-user-response.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';
import { LoginResponseDto } from './dto/login-response.dto';

@Injectable()
export class UsersService {

  constructor(
    @Inject(IUSER_REPOSITORY)
    private readonly _userRepository: IUserRepository,
    private readonly _utilsService: UtilService,
    private readonly _generalNotification: GeneralNotificationService
  ) {
  }

  async create(createUserDto: CreateUserDto, activeUser: IActiveUser) {
    try {
      let exist: User = await this._userRepository.findByEmail(createUserDto.email);

      if (exist)
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'El correo ya esta siendo usado.' });

      exist = await this._userRepository.findByIdentification(createUserDto.identification);

      if (exist)
        throw new ErrorManager({ type: 'BAD_REQUEST', message: 'La identificación ya esta siendo usado.' });

      const passwordTemp = await this._utilsService.passwordNewCustomerGeneration();

      const hashPassword = await this._utilsService.encryptString(passwordTemp);
      createUserDto.password = hashPassword;
      createUserDto.customer_id = activeUser.customer_id;
      const userCreate = await this._userRepository.create(createUserDto);
      const response = await this._utilsService.convertSchemaToObjectDto(userCreate, UserResponseDto);

      if (response) {
        this._generalNotification.sendMailNewUser(response, passwordTemp);
      }

      return userCreate;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAll(request: Request, activeUser: IActiveUser): Promise<User[]> {
    try {
      let query = { ...request.query };
      if (activeUser.profile !== ERoles.ADMIN) {
        query = { ...query, customer_id: activeUser.customer_id };
      }
      const result = await this._userRepository.findAll(query);
      return result;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findAllJoinTable(request: Request, activeUser: IActiveUser): Promise<AggregatePaginateResult<JoinTableUserResponseDto>> {
    try {
      const query = { ...request.query };
      if (activeUser.profile !== ERoles.ADMIN) {
        query['customer_id'] = activeUser.customer_id;
      }

      const result: AggregatePaginateResult<JoinTableUserResponseDto> = await this._userRepository.findAllJoinTable(query);
      return result;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findById(id: string): Promise<User> {
    try {
      const result: User = await this._userRepository.findById(id);
      if (!result) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El usuario no existe' });
      }
      return result;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    try {
      const exist: User = await this._userRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El usuario no existe' });
      }
      return await this._userRepository.update(id, updateUserDto);
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async remove(id: string): Promise<User> {
    try {
      return await await this._userRepository.remove(id);
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async changeStatusRegister(id: string, status: string, observationDelete: string, userId: string): Promise<UserResponseDto> {
    try {
      const exist: User = await this._userRepository.findById(id);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'El parámetro no existe' });
      }

      const updateDto: UpdateUserDto = {};
      updateDto.status = status;

      updateDto.deleteAt = (status === EGeneralStatus.ACTIVATE ? null : new Date());
      updateDto.deleteUser_id = (status == EGeneralStatus.ACTIVATE ? null : userId);
      updateDto.observationDelete = observationDelete;

      const result = await this._userRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, UserResponseDto);

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByEmail(email: string): Promise<UserResponseDto> {
    try {
      const exist: User = await this._userRepository.findByEmail(email);
      const response = await this._utilsService.convertSchemaToObjectDto(exist, UserResponseDto);
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByEmailWithPassword(email: string): Promise<LoginResponseDto> {
    try {
      const exist: LoginResponseDto = await this._userRepository.findByEmailWithPassword(email);
      return exist;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async findByLogin(email: string, password: string): Promise<User> {
    try {
      const exist: User = await this._userRepository.login(email, password);
      if (!exist) {
        throw new ErrorManager({ type: 'NOT_FOUND', message: 'Credenciales incorrectas' });
      }
      return exist;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

}
