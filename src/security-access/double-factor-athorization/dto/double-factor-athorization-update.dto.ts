import { PartialType } from '@nestjs/swagger';
import { DoubleFactorAthorizationCreateDto } from './double-factor-athorization-create.dto';

export class DoubleFactorAthorizationUpdateDto extends PartialType(DoubleFactorAthorizationCreateDto) { }
