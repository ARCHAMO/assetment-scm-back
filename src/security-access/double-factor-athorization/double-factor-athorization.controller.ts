import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DoubleFactorAthorizationService } from './double-factor-athorization.service';
import { DoubleFactorAthorizationCreateDto } from './dto/double-factor-athorization-create.dto';
import { ApiTags } from '@nestjs/swagger';
import { IActiveUser } from '../auth/interface/active-user.interface';
import { ActiveUser } from 'src/common/decorators/active-user.decorator';
import { Auth } from '../auth/decorators/auth.decorator';
import { DoubleFactorAthorizationUpdateDto } from './dto/double-factor-athorization-update.dto';

@Controller('double-factor-athorization')
@ApiTags('Doble factor de autorización')
export class DoubleFactorAthorizationController {

  constructor(private readonly _doubleFactorAthorizationService: DoubleFactorAthorizationService) { }

  @Post()
  @Auth()
  create(@ActiveUser() activeUser: IActiveUser) {
    return this._doubleFactorAthorizationService.create(activeUser);
  }

  @Patch(':id')
  @Auth()
  update(@Param('id') id: string, @Body() updateDto: DoubleFactorAthorizationUpdateDto, @ActiveUser() activeUser: IActiveUser) {
    updateDto.updateUser_id = activeUser._id;
    return this._doubleFactorAthorizationService.update(id, updateDto);
  }

  @Post('validateCode/:generatedCode')
  @Auth()
  validateCode(@Param('generatedCode') generatedCode: string, @ActiveUser() activeUser: IActiveUser) {
    return this._doubleFactorAthorizationService.validateCode(generatedCode, activeUser._id);
  }
}
