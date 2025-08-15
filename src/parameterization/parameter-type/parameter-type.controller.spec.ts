import { Test, TestingModule } from '@nestjs/testing';
import { ParameterTypeController } from './parameter-type.controller';
import { ParameterTypeService } from './parameter-type.service';

describe('ParameterTypeController', () => {
  let controller: ParameterTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ParameterTypeController],
      providers: [ParameterTypeService],
    }).compile();

    controller = module.get<ParameterTypeController>(ParameterTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
