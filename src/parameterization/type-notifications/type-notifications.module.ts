import { Module } from '@nestjs/common';
import { TypeNotificationsService } from './type-notifications.service';
import { TypeNotificationsController } from './type-notifications.controller';
import { TypeNotification, TypeNotificationSchema } from './schemas/type-notification.schema';
import { MongooseModule } from '@nestjs/mongoose';
import { ITYPENOTIFICATION_REPOSITORY } from './repository/typeNotificationRepository.interface';
import { TypeNotificationRepositoryImpl } from './repository/typeNotificationRepository.implement';
import { UtilService } from '@SERVICES/utils.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: TypeNotification.name, schema: TypeNotificationSchema }
    ])
  ],
  controllers: [TypeNotificationsController],
  providers: [
    TypeNotificationsService,
    UtilService,
    {
      provide: ITYPENOTIFICATION_REPOSITORY,
      useClass: TypeNotificationRepositoryImpl
    }],
})
export class TypeNotificationsModule { }
