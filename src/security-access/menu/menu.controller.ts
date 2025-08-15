import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';
import { MenuService } from './menu.service';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { ApiTags } from '@nestjs/swagger';
import { Auth } from '../auth/decorators/auth.decorator';
import { ERoles } from '@ENUM/roles.enum';
import { Request } from 'express';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { IActiveUser } from '../auth/interface/active-user.interface';

@Controller('menus')
@ApiTags('Menus')
export class MenuController {
  constructor(private readonly _menuService: MenuService) {}

  @Post()
  @Auth(ERoles.ADMIN)
  create(@Body() createMenuDto: CreateMenuDto, @ActiveUser() activeUser: IActiveUser) {
    createMenuDto.createdUser_id = activeUser._id;
    return this._menuService.create(createMenuDto);
  }

  @Get()
  @Auth(ERoles.ADMIN, ERoles.OWNER)
  findAll(@Req() request: Request, @ActiveUser() activeUser: IActiveUser) {
    return this._menuService.findAll(request, activeUser);
  }

  @Get(':id')
  @Auth(ERoles.ADMIN)
  findOne(@Param('id') id: string) {
    return this._menuService.findById(id);
  }

  @Patch(':id')
  @Auth(ERoles.ADMIN)
  update(@Param('id') id: string, @Body() updateMenuDto: UpdateMenuDto, @ActiveUser() activeUser: IActiveUser) {
    updateMenuDto.updateUser_id = activeUser._id;
    return this._menuService.update(id, updateMenuDto);
  }

  @Patch('changeStatus/:id/:status')
  @Auth(ERoles.ADMIN)
  changeStatus(
    @Param('id') id: string,
    @Param('status') status: string,
    @Body() { observationDelete }: { observationDelete: string },
    @ActiveUser() activeUser: IActiveUser
  ) {
    return this._menuService.changeStatusRegister(id, status, observationDelete, activeUser._id);
  }

  @Delete(':id')
  @Auth(ERoles.ADMIN)
  remove(@Param('id') id: string) {
    return this._menuService.remove(id);
  }
}
