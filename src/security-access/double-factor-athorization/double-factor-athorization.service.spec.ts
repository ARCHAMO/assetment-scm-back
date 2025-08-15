import { Test, TestingModule } from '@nestjs/testing';
import { DoubleFactorAthorizationService } from './double-factor-athorization.service';

describe('DoubleFactorAthorizationService', () => {
  let service: DoubleFactorAthorizationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DoubleFactorAthorizationService],
    }).compile();

    service = module.get<DoubleFactorAthorizationService>(DoubleFactorAthorizationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
