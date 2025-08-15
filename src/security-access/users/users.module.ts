import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User, UserSchema } from './schemas/user.schema';
import { IUSER_REPOSITORY } from './repository/userRepository.interface';
import { UserRepositoryImpl } from './repository/userRepository.implement';
import { UtilService } from '@SERVICES/utils.service';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema }
    ])
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    UtilService,
    GeneralNotificationService,
    {
      provide: IUSER_REPOSITORY,
      useClass: UserRepositoryImpl
    }
  ],
  exports: [
    UsersService
  ]
})
export class UsersModule { }
