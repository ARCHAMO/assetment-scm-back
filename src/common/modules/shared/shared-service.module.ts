import { TaskCronJobsService } from '@SERVICES/task-cronjobs.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [
  ],
  providers: [
    TaskCronJobsService,
  ],
  exports: [
  ]
})
export class SharedServiceModule { }
