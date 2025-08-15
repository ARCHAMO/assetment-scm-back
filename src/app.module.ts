import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SecurityAccessModule } from './security-access/security-access.module';
import { ParameterizationModule } from './parameterization/parameterization.module';
import { Audit, AuditSchema } from '@SCHEMAS/audit.schema';
import { MailerModule } from '@nestjs-modules/mailer';
import { ConfigModule } from '@nestjs/config';
import { CloudinaryModule } from './common/modules/cloudinary/cloudinary.module';
import { UtilsController } from './common/controllers/utils/utils.controller';
import { ScheduleModule } from '@nestjs/schedule';
import { SharedServiceModule } from './common/modules/shared/shared-service.module';

@Module({
  imports: [
    SharedServiceModule,
    CloudinaryModule,
    ScheduleModule.forRoot(),
    ConfigModule.forRoot({
      envFilePath: '.development.env',
      isGlobal: true
    }),
    MailerModule.forRoot({
      transport: {
        host: process.env.EMAIL_HOST,
        secure: false,
        auth: {
          user: process.env.EMAIL_USERNAME,
          pass: process.env.EMAIL_PASSWORD,
        },
      },
    }),
    MongooseModule.forRoot(
      'mongodb+srv://' + process.env.DATABASE_USER + ':' + process.env.DATABASE_PASS + '@' + process.env.DATABASE_URI
    ),
    MongooseModule.forFeature([
      {
        name: Audit.name,
        schema: AuditSchema
      }
    ]),
    SecurityAccessModule,
    ParameterizationModule,
  ],
  controllers: [UtilsController],
  providers: [
  ],
})
export class AppModule { }
