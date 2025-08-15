import { Module } from '@nestjs/common';
import { MenuService } from './menu.service';
import { MenuController } from './menu.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Menu, MenuSchema } from './schemas/menu.schema';
import { MenuRepositoryImpl } from './repository/menuRepository.implement';
import { IMENU_REPOSITORY } from './repository/menuRepository.interface';
import { UtilService } from '@SERVICES/utils.service';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({
  imports: [
    ProfilesModule,
    MongooseModule.forFeature([
      { name: Menu.name, schema: MenuSchema }
    ])
  ],
  controllers: [MenuController],
  providers: [
    MenuService,
    UtilService,
    {
      provide: IMENU_REPOSITORY,
      useClass: MenuRepositoryImpl
    }
  ],
})
export class MenuModule {}
