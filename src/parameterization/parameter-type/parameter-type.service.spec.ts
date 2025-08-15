import { Test, TestingModule } from '@nestjs/testing';
import { ParameterTypeService } from './parameter-type.service';

describe('ParameterTypeService', () => {
  let service: ParameterTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ParameterTypeService],
    }).compile();

    service = module.get<ParameterTypeService>(ParameterTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
