import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AggregatePaginateModel, Types } from 'mongoose';
import { IDoubleFactorAthorizationRepository } from './double-factor-athorization-repository.interface';
import { DoubleFactorAthorization, DoubleFactorAthorizationDocument } from '../schemas/double-factor-athorization.schema';
import { DoubleFactorAthorizationUpdateDto } from '../dto/double-factor-athorization-update.dto';
import { DoubleFactorAthorizationCreateDto } from '../dto/double-factor-athorization-create.dto';

@Injectable()
export class DoubleFactorAthorizationRepositoryImpl implements IDoubleFactorAthorizationRepository {

    constructor(
        @InjectModel(DoubleFactorAthorization.name) private _doubleFactorAthorizationModel: AggregatePaginateModel<DoubleFactorAthorizationDocument>
    ) { }

    async create(createDto: DoubleFactorAthorizationCreateDto): Promise<DoubleFactorAthorization> {
        const createDoubleFactorAthorization = new this._doubleFactorAthorizationModel(createDto);
        return await createDoubleFactorAthorization.save();
    }

    async update(id: string, updateDto: DoubleFactorAthorizationUpdateDto): Promise<DoubleFactorAthorization> {
        const objectId = new Types.ObjectId(id);
        return await this._doubleFactorAthorizationModel.findOneAndUpdate({ _id: objectId }, updateDto, {
            new: true
        });
    }

    async findByUserAndCode(userId: string, generateCode: string): Promise<DoubleFactorAthorization> {
        const objectId = new Types.ObjectId(userId);
        return await this._doubleFactorAthorizationModel.findOne({ user_id: objectId, generatedCode: generateCode, isValid: true }).exec();
    }
}