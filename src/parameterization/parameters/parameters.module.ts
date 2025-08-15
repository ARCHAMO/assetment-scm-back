import { Module } from '@nestjs/common';
import { ParametersService } from './parameters.service';
import { ParametersController } from './parameters.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Parameter, ParameterSchema } from './schemas/parameter.schema';
import { IPARAMETER_REPOSITORY } from './repository/parameterRepository.interface';
import { ParameterRepositoryImpl } from './repository/parameterRepository.implement';
import { UtilService } from '@SERVICES/utils.service';
import { ParameterTypeModule } from '../parameter-type/parameter-type.module';

@Module({
  imports: [
    ParameterTypeModule,
    MongooseModule.forFeature([
      { name: Parameter.name, schema: ParameterSchema }
    ])
  ],
  controllers: [ParametersController],
  providers: [
    ParametersService,
    UtilService,
    {
      provide: IPARAMETER_REPOSITORY,
      useClass: ParameterRepositoryImpl
    }
  ],
  exports: [
    ParametersService
  ]
})
export class ParametersModule { }
