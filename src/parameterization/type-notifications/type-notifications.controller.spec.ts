import { Test, TestingModule } from '@nestjs/testing';
import { TypeNotificationsController } from './type-notifications.controller';
import { TypeNotificationsService } from './type-notifications.service';

describe('TypeNotificationsController', () => {
  let controller: TypeNotificationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TypeNotificationsController],
      providers: [TypeNotificationsService],
    }).compile();

    controller = module.get<TypeNotificationsController>(TypeNotificationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
