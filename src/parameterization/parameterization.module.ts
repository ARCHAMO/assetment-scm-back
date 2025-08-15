import { Module } from '@nestjs/common';
import { ParametersModule } from './parameters/parameters.module';
import { ParameterTypeModule } from './parameter-type/parameter-type.module';
import { TypeNotificationsModule } from './type-notifications/type-notifications.module';

@Module({
    imports: [
        ParametersModule,
        ParameterTypeModule,
        TypeNotificationsModule,
    ],
    controllers: [],
    providers: [],
})
export class ParameterizationModule { }
