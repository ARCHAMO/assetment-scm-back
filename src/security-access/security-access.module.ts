import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PermissionsModule } from './permissions/permissions.module';
import { ProfilesModule } from './profiles/profiles.module';
import { UsersModule } from './users/users.module';
import { MenuModule } from './menu/menu.module';
import { DoubleFactorAthorizationModule } from './double-factor-athorization/double-factor-athorization.module';

@Module({
  imports: [AuthModule, UsersModule, PermissionsModule, ProfilesModule, MenuModule, DoubleFactorAthorizationModule]
})
export class SecurityAccessModule { }
