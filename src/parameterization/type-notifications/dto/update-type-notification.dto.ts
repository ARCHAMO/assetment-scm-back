import { PartialType } from '@nestjs/swagger';
import { CreateTypeNotificationDto } from './create-type-notification.dto';

export class UpdateTypeNotificationDto extends PartialType(CreateTypeNotificationDto) {}
