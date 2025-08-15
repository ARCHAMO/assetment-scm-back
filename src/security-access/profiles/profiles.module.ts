import { Module } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Profile, ProfileSchema } from './schemas/profile.schema';
import { UtilService } from '@SERVICES/utils.service';
import { IPROFILE_REPOSITORY } from './repository/profileRepository.interface';
import { ProfileRepositoryImpl } from './repository/profileRepository.implement';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Profile.name, schema: ProfileSchema }
    ])
  ],
  controllers: [ProfilesController],
  providers: [
    ProfilesService,
    UtilService,
    {
      provide: IPROFILE_REPOSITORY,
      useClass: ProfileRepositoryImpl
    }
  ],
  exports: [
    ProfilesService
  ]
})
export class ProfilesModule {}
