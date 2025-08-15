import { Inject, Injectable } from '@nestjs/common';
import { DoubleFactorAthorizationCreateDto } from './dto/double-factor-athorization-create.dto';
import { DoubleFactorAthorizationUpdateDto } from './dto/double-factor-athorization-update.dto';
import { IDOUBLE_FACTOR_AUTHORIZATION_REPOSITORY, IDoubleFactorAthorizationRepository } from './repository/double-factor-athorization-repository.interface';
import { UtilService } from '@SERVICES/utils.service';
import { ErrorManager } from '@UTILS/error.manager';
import { DoubleFactorAthorizationResponseDto } from './dto/double-factor-athorization-response.dto';
import { EDoubleFactorAthorizationStatus } from './schemas/double-factor-athorization.schema';
import { IActiveUser } from '../auth/interface/active-user.interface';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';

@Injectable()
export class DoubleFactorAthorizationService {

  constructor(
    @Inject(IDOUBLE_FACTOR_AUTHORIZATION_REPOSITORY)
    private readonly _doubleFactorAthorizationRepository: IDoubleFactorAthorizationRepository,
    private readonly _utilsService: UtilService,
    private readonly _generalNotification: GeneralNotificationService

  ) { }

  async create(activeUser: IActiveUser) {
    try {
      const createDto = new DoubleFactorAthorizationCreateDto();
      createDto.user_id = activeUser._id;
      createDto.generatedCode = await this._utilsService.generateRandomCode();
      const createNewCode = await this._doubleFactorAthorizationRepository.create(createDto);
      const response = await this._utilsService.convertSchemaObjectToDtoObject(DoubleFactorAthorizationResponseDto, createNewCode);

      if (createNewCode.isValid) {
        this._generalNotification.sendMailCodeForPayment(activeUser.email, createNewCode.generatedCode);
      }

      response.isValid = null;

      return response;

    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async update(id: string, updateDto: DoubleFactorAthorizationUpdateDto): Promise<DoubleFactorAthorizationResponseDto> {
    try {
      const result = await this._doubleFactorAthorizationRepository.update(id, updateDto);
      const response = await this._utilsService.convertSchemaToObjectDto(result, DoubleFactorAthorizationResponseDto);

      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }

  async validateCode(generatedCode: string, user_id: string): Promise<DoubleFactorAthorizationResponseDto> {
    try {
      let response: DoubleFactorAthorizationResponseDto = {
        _id: '',
        user_id: '',
        statusProcess: '',
        isValid: false,
        message: '',
      };

      const codeValidate = await this._doubleFactorAthorizationRepository.findByUserAndCode(user_id, generatedCode);

      if (codeValidate === null) {
        response = {
          _id: null,
          user_id: null,
          statusProcess: null,
          isValid: false,
          message: 'Código inválido'
        };
      } else {
        const convertDto = await this._utilsService.convertSchemaToObjectDto(codeValidate, DoubleFactorAthorizationResponseDto);

        if (!codeValidate || codeValidate.statusProcess === EDoubleFactorAthorizationStatus.EXPIRED || codeValidate.expiratedDate < new Date()) {
          const updatedCode = await this._doubleFactorAthorizationRepository.update(convertDto._id, { statusProcess: EDoubleFactorAthorizationStatus.EXPIRED, isValid: false });
          response = {
            _id: convertDto._id,
            user_id: updatedCode.user_id,
            statusProcess: updatedCode.statusProcess,
            isValid: updatedCode.isValid,
            message: 'Código inválido'
          };
        } else {
          const updatedCode = await this._doubleFactorAthorizationRepository.update(convertDto._id, { statusProcess: EDoubleFactorAthorizationStatus.VALIDATED, isValid: true });
          response = {
            _id: convertDto._id,
            user_id: convertDto.user_id,
            statusProcess: updatedCode.statusProcess,
            isValid: updatedCode.isValid,
            message: 'Código valido'
          };
        }
      }
      return response;
    } catch (error) {
      throw ErrorManager.createSignatureError(error.message);
    }
  }
}
