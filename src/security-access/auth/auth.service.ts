import { UtilService } from '@SERVICES/utils.service';
import { ErrorManager } from '@UTILS/error.manager';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from 'src/security-access/users/dto/login-user.dto';
import { UsersService } from 'src/security-access/users/users.service';
import { LoginResponseDto } from '../users/dto/login-response.dto';
import { ICustomerConfig } from 'src/common/interfaces/customer-config.interface';
import { UserResponseDto } from '../users/dto/user-response.dto';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';

@Injectable()
export class AuthService {

    private readonly config: any;

    constructor(
        private readonly _userService: UsersService,
        private readonly _utilService: UtilService,
        private readonly _jwtService: JwtService,
        private readonly _utilsService: UtilService,
        private readonly _generalNotification: GeneralNotificationService,
    ) {
    }

    async loginAuth(loginDto: LoginUserDto) {
        try {
            const userExist: LoginResponseDto = await this._userService.findByEmailWithPassword(loginDto.email);
            const isValidPassword = await this._utilService.compareEncrypt(loginDto.password, userExist.password);

            if (!userExist || !isValidPassword) {
                throw new ErrorManager({ type: 'UNAUTHORIZED', message: 'Credenciales incorrectas.' });
            }

            const payload = {
                _id: userExist['_id'],
                rol_id: userExist.profile_id,
                profile: userExist.profileCode,
                email: loginDto.email,
                customer_id: userExist.customer_id
            };

            const token = await this._jwtService.signAsync(payload);

            const config: ICustomerConfig = { decimalPoint: 0, formatDate: '', formatDateTime: '', money: '' };

            return {
                token,
                config,
                user: {
                    _id: userExist._id,
                    email: userExist.email,
                    fullName: userExist.fullName,
                    avatarURL: userExist.avatarURL,
                }
            };
        } catch (error) {
            throw ErrorManager.createSignatureError(error.message);
        }
    }

    async register() {

    }

    async recoveryPassword(email: string) {
        try {
            const userExist: LoginResponseDto = await this._userService.findByEmailWithPassword(email);
            if (!userExist) {
                throw new ErrorManager({ type: 'UNAUTHORIZED', message: 'Correo no registrado.' });
            }
            const passwordTemp = await this._utilsService.passwordNewCustomerGeneration();
            const hashPassword = await this._utilsService.encryptString(passwordTemp);

            userExist.password = hashPassword;
            const userCreate = await this._userService.update(userExist._id, userExist);
            const response = await this._utilsService.convertSchemaToObjectDto(userCreate, UserResponseDto);

            if (response) {
                this._generalNotification.sendMailRecoveryPassword(response, passwordTemp);
            }
            return { email };
        } catch (error) {
            throw ErrorManager.createSignatureError(error.message);
        }
    }
}
