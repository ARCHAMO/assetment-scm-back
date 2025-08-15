import { Test, TestingModule } from '@nestjs/testing';
import { AzureDevopsController } from './azure-devops.controller';

describe('AzureDevopsController', () => {
  let controller: AzureDevopsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AzureDevopsController],
    }).compile();

    controller = module.get<AzureDevopsController>(AzureDevopsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
