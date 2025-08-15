import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';
import { ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { Request } from 'express';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { IActiveUser } from '../auth/interface/active-user.interface';

@Controller('permissions')
@ApiTags('Permissions')
export class PermissionsController {

  constructor(private readonly _permissionsService: PermissionsService) { }

  @Post()
  @Auth(ERoles.ADMIN)
  create(@Body() createPermissionDto: CreatePermissionDto) {
    createPermissionDto.createdUser_id = createPermissionDto.createdUser_id ?? process.env.USER_ADMIN_ID;
    return this._permissionsService.create(createPermissionDto);
  }

  @Get()
  @Auth(ERoles.ADMIN)
  findAll(@Req() request: Request) {
    return this._permissionsService.findAll(request);
  }

  @Get(':id')
  @Auth(ERoles.ADMIN)
  findOne(@Param('id') id: string) {
    return this._permissionsService.findById(id);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN)
  update(@Param('id') id: string, @Body() updatePermissionDto: UpdatePermissionDto, @ActiveUser() activeUser: IActiveUser) {
    updatePermissionDto.updateUser_id = activeUser._id;
    return this._permissionsService.update(id, updatePermissionDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this._permissionsService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN)
  remove(@Param('id') id: string) {
    return this._permissionsService.remove(id);
  }
}
