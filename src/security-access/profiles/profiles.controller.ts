import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { ProfilesService } from './profiles.service';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { IActiveUser } from '../auth/interface/active-user.interface';
import { Auth } from '../auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';

@Controller('profiles')
@ApiTags('Profiles')
export class ProfilesController {

  constructor(private readonly _profileService: ProfilesService) { }

  @Post()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  create(@Body() createProfileDto: CreateProfileDto, @ActiveUser() activeUser: IActiveUser) {
    createProfileDto.createdUser_id = activeUser._id;
    createProfileDto.customer_id = activeUser.customer_id;
    return this._profileService.create(createProfileDto);
  }

  @Get()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findAll(@Req() request: Request, @ActiveUser() activeUser: IActiveUser) {
    return this._profileService.findAll(request, activeUser);
  }

  @Get(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findOne(@Param('id') id: string) {
    return this._profileService.findById(id);
  }

  @Get('findByName/:name')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findByName(@Param('name') name: string, @ActiveUser() activeUser: IActiveUser) {
    return this._profileService.findByName(name, activeUser.customer_id);
  }

  @Get('findByCode/:code')
  @Auth()
  findByCode(@Param('code') code: string, @ActiveUser() activeUser: IActiveUser) {
    return this._profileService.findByCode(code, activeUser.customer_id);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto, @ActiveUser() activeUser: IActiveUser) {
    updateProfileDto.updateUser_id = activeUser._id;
    return this._profileService.update(id, updateProfileDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this._profileService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN)
  remove(@Param('id') id: string) {
    return this._profileService.remove(id);
  }
}
