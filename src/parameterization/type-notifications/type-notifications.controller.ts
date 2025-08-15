import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { TypeNotificationsService } from './type-notifications.service';
import { CreateTypeNotificationDto } from './dto/create-type-notification.dto';
import { UpdateTypeNotificationDto } from './dto/update-type-notification.dto';
import { Request } from 'express';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { Auth } from 'src/security-access/auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';

@Controller('type-notifications')
export class TypeNotificationsController {
  constructor(private readonly _typeNotificationsService: TypeNotificationsService) {}

  @Post()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  create(@Body() createTypeNotificationDto: CreateTypeNotificationDto, @ActiveUser() activeUser: IActiveUser) {
    createTypeNotificationDto.createdUser_id = activeUser._id;
    return this._typeNotificationsService.create(createTypeNotificationDto);
  }

  @Get()
  findAll(@Req() request: Request) {
    return this._typeNotificationsService.findAll(request);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this._typeNotificationsService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTypeNotificationDto: UpdateTypeNotificationDto, @ActiveUser() activeUser: IActiveUser) {
    updateTypeNotificationDto.updateUser_id = activeUser._id;
    return this._typeNotificationsService.update(id, updateTypeNotificationDto);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN)
  remove(@Param('id') id: string) {
    return this._typeNotificationsService.remove(id);
  }
}
