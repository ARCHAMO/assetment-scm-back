import { Body, Controller, Post } from '@nestjs/common';
import { LoginUserDto } from 'src/security-access/users/dto/login-user.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {

    constructor(
        private readonly _authService: AuthService,
    ) { }

    @Post('login')
    login(@Body() loginDto: LoginUserDto) {
        return this._authService.loginAuth(loginDto);
    }

    @Post('recoveryPassword')
    recoveryPassword(@Body() recoveryPasswordDto: any) {
        return this._authService.recoveryPassword(recoveryPasswordDto.email);
    }

    @Post('logout')
    logout(@Body() token: any) {

    }

}
