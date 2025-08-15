import { Test, TestingModule } from '@nestjs/testing';
import { DoubleFactorAthorizationController } from './double-factor-athorization.controller';
import { DoubleFactorAthorizationService } from './double-factor-athorization.service';

describe('DoubleFactorAthorizationController', () => {
  let controller: DoubleFactorAthorizationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DoubleFactorAthorizationController],
      providers: [DoubleFactorAthorizationService],
    }).compile();

    controller = module.get<DoubleFactorAthorizationController>(DoubleFactorAthorizationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
