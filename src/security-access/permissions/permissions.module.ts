import { Module } from '@nestjs/common';
import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Permission, PermissionSchema } from './schemas/permission.schema';
import { UtilService } from '@SERVICES/utils.service';
import { IPERMISSION_REPOSITORY } from './repository/permissionRepository.interface';
import { PermissionRepositoryImpl } from './repository/permissionRepository.implement';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Permission.name, schema: PermissionSchema }
    ])
  ],
  controllers: [PermissionsController],
  providers: [
    PermissionsService,
    UtilService,
    {
      provide: IPERMISSION_REPOSITORY,
      useClass: PermissionRepositoryImpl
    }
  ],
})
export class PermissionsModule {}
