import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { ParametersService } from './parameters.service';
import { CreateParameterDto } from './dto/create-parameter.dto';
import { UpdateParameterDto } from './dto/update-parameter.dto';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { Auth } from 'src/security-access/auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';

@Controller('parameters')
@ApiTags('Parameters')
export class ParametersController {

  constructor(private readonly _parametersService: ParametersService) { }

  @Post()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  create(@Body() createParameterDto: CreateParameterDto, @ActiveUser() activeUser: IActiveUser) {
    createParameterDto.createdUser_id = activeUser._id;
    return this._parametersService.create(createParameterDto);
  }

  @Get()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findAll(@Req() request: Request, @ActiveUser() activeUser: IActiveUser) {
    return this._parametersService.findAll(request, activeUser);
  }

  @Get('/typeParameterCode/:code')
  @Auth()
  findByCodeTypeParameter(@Param('code') code: string) {
    return this._parametersService.findByCodeTypeParameter(code);
  }

  @Get(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findId(@Param('id') id: string) {
    return this._parametersService.findById(id);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  update(@Param('id') id: string, @Body() updateParameterDto: UpdateParameterDto, @ActiveUser() activeUser: IActiveUser) {
    updateParameterDto.updateUser_id = activeUser._id;
    return this._parametersService.update(id, updateParameterDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this._parametersService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  remove(@Param('id') id: string) {
    return this._parametersService.remove(id);
  }
}
