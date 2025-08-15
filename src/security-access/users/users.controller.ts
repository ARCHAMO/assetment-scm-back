import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { Auth } from 'src/security-access/auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';

@Controller('users')
@ApiTags('Users')
export class UsersController {
  constructor(private readonly _usersService: UsersService) { }

  @Post()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  create(@Body() createUserDto: CreateUserDto, @ActiveUser() activeUser: IActiveUser) {
    createUserDto.createdUser_id = activeUser._id;
    return this._usersService.create(createUserDto, activeUser);
  }

  @Get('joinTable')
  @Auth()
  findAllJoinTable(@Req() request: Request, @ActiveUser() activeUser: IActiveUser) {
    return this._usersService.findAllJoinTable(request, activeUser);
  }

  @Get()
  @Auth()
  findAll(
    @Req() request: Request, @ActiveUser() activeUser: IActiveUser
  ) {
    return this._usersService.findAll(request, activeUser);
  }

  @Get(':id')
  @Auth()
  findById(@Param('id') id: string) {
    return this._usersService.findById(id);
  }

  @Get(':id')
  @Auth()
  findByEmail(@Param('email') email: string) {
    return this._usersService.findByEmail(email);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto, @ActiveUser() activeUser: IActiveUser) {
    updateUserDto.updateUser_id = activeUser._id;
    return this._usersService.update(id, updateUserDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN, ERoles.USER)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this._usersService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN)
  remove(@Param('id') id: string) {
    return this._usersService.remove(id);
  }
}
