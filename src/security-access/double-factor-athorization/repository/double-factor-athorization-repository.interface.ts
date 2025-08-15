import { DoubleFactorAthorizationCreateDto } from "../dto/double-factor-athorization-create.dto";
import { DoubleFactorAthorizationUpdateDto } from "../dto/double-factor-athorization-update.dto";
import { DoubleFactorAthorization } from "../schemas/double-factor-athorization.schema";

export const IDOUBLE_FACTOR_AUTHORIZATION_REPOSITORY = 'IDoubleFactorAthorizationRepository';

export interface IDoubleFactorAthorizationRepository {
    create(createDto: DoubleFactorAthorizationCreateDto): Promise<DoubleFactorAthorization>;
    update(id: string, updateCustomerDto: DoubleFactorAthorizationUpdateDto): Promise<DoubleFactorAthorization>;
    findByUserAndCode(userId: string, generateCode: string): Promise<DoubleFactorAthorization | null>;
}