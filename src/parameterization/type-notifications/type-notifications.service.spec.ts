import { Test, TestingModule } from '@nestjs/testing';
import { TypeNotificationsService } from './type-notifications.service';

describe('TypeNotificationsService', () => {
  let service: TypeNotificationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TypeNotificationsService],
    }).compile();

    service = module.get<TypeNotificationsService>(TypeNotificationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
