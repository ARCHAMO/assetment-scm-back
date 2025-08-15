import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/security-access/users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from "./constants/jwt.constant";
import { UtilService } from '@SERVICES/utils.service';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';
import { GoogleSheetsService } from '@SERVICES/google-sheets.service';

@Module({
  imports: [
    UsersModule,
    JwtModule.register(
      {
        global: true,
        secret: jwtConstants.secret,
        signOptions: { expiresIn: "1d" },
      }
    ),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    UtilService,
    GeneralNotificationService,
    GoogleSheetsService

  ]
})
export class AuthModule { }
