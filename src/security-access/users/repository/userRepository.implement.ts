import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { AggregatePaginateModel, AggregatePaginateResult, PaginateOptions } from 'mongoose';
import { User, UserDocument } from '../schemas/user.schema';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { IUserRepository } from './userRepository.interface';
import { JoinTableUserResponseDto } from '../dto/joinTable-user-response.dto';
import { EGeneralStatus } from '@ENUM/general-status.enum';
import { LoginResponseDto } from '../dto/login-response.dto';
import { UtilService } from '@SERVICES/utils.service';
import { EErrors, ErrorManager } from '@UTILS/error.manager';

@Injectable()
export class UserRepositoryImpl implements IUserRepository {

    constructor(
        @InjectModel(User.name) private _userModel: AggregatePaginateModel<UserDocument>,
        private readonly _utilsService: UtilService,
    ) { }

    async login(email: string, password: string): Promise<User> {
        const loginUser = await this._userModel.findOne({ email, password }).exec();
        return loginUser;
    }

    async findByEmail(email: string): Promise<User> {
        return await this._userModel.findOne({ email }).exec();
    }

    async findByIdentification(identification: string): Promise<User> {
        return await this._userModel.findOne({ identification }).exec();
    }

    async findByEmailWithPassword(email: string): Promise<LoginResponseDto> {

        const queryMatch = {
            status: EGeneralStatus.ACTIVATE,
            email
        };

        const myAggregate = await this._userModel.aggregate([
            {
                $lookup: {
                    from: "profiles",
                    localField: "profile_id",
                    foreignField: "_id",
                    as: "profile"
                }
            },
            {
                $lookup: {
                    from: "customers",
                    localField: "customer_id",
                    foreignField: "_id",
                    as: "customer"
                }
            },
            {
                $addFields: {
                    profile: { $arrayElemAt: ["$profile", 0] },
                    customer: { $arrayElemAt: ["$customer", 0] },
                }
            },
            {
                $match: queryMatch
            },
            {
                $sort: { _id: -1 }
            },
            {
                $project: {
                    _id: 1,
                    email: 1,
                    password: 1,
                    profile_id: "$profile._id",
                    profileName: "$profile.name",
                    profileCode: "$profile.code",
                    customer_id: "$customer._id",
                    fullName: 1,
                    avatarURL: 1
                }
            },
            {
                $limit: 1
            }
        ]).exec();

        // const resultLogin = await this._userModel.aggregatePaginate(myAggregate);
        const response = await this._utilsService.convertSchemaToObjectDto(myAggregate[0], LoginResponseDto);

        return response;

        // return await this._userModel
        //     .findOne({ email })
        //     .populate('customer_id', '_id')
        //     .select(['_id', 'email', 'password', 'roles', 'customer_id', 'fullName', 'avatarURL'])
        //     .exec();
    }

    async create(createCustomerDto: CreateUserDto): Promise<User> {
        try {
            const createCustomer = new this._userModel(createCustomerDto);
            return await createCustomer.save();
        } catch (error) {
            console.log(error.message);
            throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(query: any): Promise<User[]> {
        return await this._userModel
            .find(query)
            .setOptions({ sanitizeFilter: true })
            .exec();
    }

    async findAllJoinTable(request: any): Promise<AggregatePaginateResult<JoinTableUserResponseDto>> {
        try {
            const limit = request.limit || 10;
            const page = request.page || 1;
            const queryMatch: any = {};

            if (request.status !== undefined && request.status !== '') {
                queryMatch["status"] = request.status;
            }

            if (request.globalFilter !== undefined && request.globalFilter !== '') {
                queryMatch['$or'] = [
                    { "fullName": { $regex: request.globalFilter, $options: "i" } },
                    { "identification": { $regex: request.globalFilter, $options: "i" } },
                    { "mobile": { $regex: request.globalFilter, $options: "i" } },
                    { "email": { $regex: request.globalFilter, $options: "i" } }
                ]
            }

            const myAggregate = this._userModel.aggregate([
                {
                    $lookup: {
                        from: "customers",
                        localField: "customer_id",
                        foreignField: "_id",
                        as: "customer"
                    }
                },
                {
                    $lookup: {
                        from: "parameters",
                        localField: "indicativoMobile_id",
                        foreignField: "_id",
                        as: "parameter"
                    }
                },
                {
                    $addFields: {
                        parameter: { $arrayElemAt: ["$parameter", 0] },
                        customer: { $arrayElemAt: ["$customer", 0] }
                    }
                },
                {
                    $match: queryMatch
                },
                {
                    $sort: { _id: -1 }
                },
                {
                    $project: {
                        _id: 1,
                        identification: 1,
                        fullName: 1,
                        avatarURL: 1,
                        codeMobile: "$parameter.code",
                        fullNameCliente: "$customer.fullName",
                        logoURL: "$customer.logoURL",
                        phoneNumber: 1,
                        mobile: 1,
                        email: 1,
                        status: 1,
                    }
                }
            ]);

            const options: PaginateOptions = {
                select: [],
                limit: parseInt(limit.toString()),
                page: parseInt(page.toString()),
            };
            return await this._userModel.aggregatePaginate(myAggregate, options);
        } catch (error) {
            throw ErrorManager.createSignatureError('Error interno en base de datos. Mensaje: ' + error);
        }
    }

    async findById(id: string): Promise<User> {
        return await this._userModel.findOne({ _id: id }).exec();
    }

    async update(id: string, updateCustomerDto: UpdateUserDto): Promise<User> {
        return await this._userModel.findOneAndUpdate({ _id: id }, updateCustomerDto, {
            new: true
        });
    }

    async remove(id: string): Promise<User> {
        return await this._userModel.findByIdAndRemove({ _id: id }).exec();
    }

}