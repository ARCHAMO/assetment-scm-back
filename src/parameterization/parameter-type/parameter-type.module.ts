import { ParameterTypeRepositoryImpl } from './repository/parameter-typeRepository.implement';
import { Module } from '@nestjs/common';
import { ParameterTypeService } from './parameter-type.service';
import { ParameterTypeController } from './parameter-type.controller';
import { IPARAMETERTYPE_REPOSITORY } from './repository/parameter-typeRepository.interface';
import { MongooseModule } from '@nestjs/mongoose';
import { ParameterType, ParameterTypeSchema } from './schemas/parameter-type.schema';
import { UtilService } from '@SERVICES/utils.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: ParameterType.name, schema: ParameterTypeSchema }
    ])
  ],
  controllers: [ParameterTypeController],
  providers: [
    ParameterTypeService,
    UtilService,
    {
      provide: IPARAMETERTYPE_REPOSITORY,
      useClass: ParameterTypeRepositoryImpl
    },
  ],
  exports: [
    ParameterTypeService
  ]
})
export class ParameterTypeModule { }
