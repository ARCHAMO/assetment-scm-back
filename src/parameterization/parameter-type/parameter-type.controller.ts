import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { ParameterTypeService } from './parameter-type.service';
import { CreateParameterTypeDto } from './dto/create-parameter-type.dto';
import { UpdateParameterTypeDto } from './dto/update-parameter-type.dto';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { Auth } from 'src/security-access/auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { IActiveUser } from 'src/security-access/auth/interface/active-user.interface';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';

@Controller('parameterType')
@ApiTags('Parameters type')
export class ParameterTypeController {
  constructor(private readonly parameterTypeService: ParameterTypeService) { }

  @Post()
  @Auth(ERoles.ADMIN)
  create(@Body() createParameterTypeDto: CreateParameterTypeDto) {
    createParameterTypeDto.createdUser_id = createParameterTypeDto.createdUser_id ?? process.env.USER_ADMIN_ID;
    return this.parameterTypeService.create(createParameterTypeDto);
  }

  @Get()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findAll(@Req() request: Request) {
    return this.parameterTypeService.findAll(request);
  }

  @Get(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findId(@Param('id') id: string) {
    return this.parameterTypeService.findById(id);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  update(@Param('id') id: string, @Body() updateParameterTypeDto: UpdateParameterTypeDto, @ActiveUser() activeUser: IActiveUser) {
    updateParameterTypeDto.updateUser_id = activeUser._id;
    return this.parameterTypeService.update(id, updateParameterTypeDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this.parameterTypeService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  remove(@Param('id') id: string) {
    return this.parameterTypeService.remove(id);
  }
}
