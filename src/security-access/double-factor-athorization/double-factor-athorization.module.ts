import { Module } from '@nestjs/common';
import { DoubleFactorAthorizationService } from './double-factor-athorization.service';
import { DoubleFactorAthorizationController } from './double-factor-athorization.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { DoubleFactorAthorization, DoubleFactorAthorizationSchema } from './schemas/double-factor-athorization.schema';
import { IDOUBLE_FACTOR_AUTHORIZATION_REPOSITORY } from './repository/double-factor-athorization-repository.interface';
import { DoubleFactorAthorizationRepositoryImpl } from './repository/double-factor-athorization-repository.implement';
import { UtilService } from '@SERVICES/utils.service';
import { GeneralNotificationService } from '@SERVICES/generalNotification.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: DoubleFactorAthorization.name,
        schema: DoubleFactorAthorizationSchema
      }
    ])
  ],
  controllers: [DoubleFactorAthorizationController],
  providers: [
    DoubleFactorAthorizationService,
    UtilService,
    GeneralNotificationService,
    {
      provide: IDOUBLE_FACTOR_AUTHORIZATION_REPOSITORY,
      useClass: DoubleFactorAthorizationRepositoryImpl
    },
  ],
})
export class DoubleFactorAthorizationModule { }
