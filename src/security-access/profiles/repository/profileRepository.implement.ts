import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { PaginateModel, PaginateOptions, AggregatePaginateResult, Types } from "mongoose";
import { IProfileRepository } from "./profileRepository.interface";
import { Profile, ProfileDocument } from "../schemas/profile.schema";
import { CreateProfileDto } from "../dto/create-profile.dto";
import { UpdateProfileDto } from "../dto/update-profile.dto";
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class ProfileRepositoryImpl implements IProfileRepository {

    constructor(
        @InjectModel(Profile.name) private _profileModel: PaginateModel<ProfileDocument>,
    ) { }

    async create(createProfileDto: CreateProfileDto): Promise<Profile> {
        try {
            const createProfileType = new this._profileModel(createProfileDto);
            return await createProfileType.save();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(request: any): Promise<AggregatePaginateResult<Profile>> {
        try {
            const limit = request.limit || 10;
            const page = request.page || 1;
            const queryMatch: any = {};

            const options: PaginateOptions = {
                select: [],
                limit: parseInt(limit.toString()),
                page: parseInt(page.toString()),
            };

            if (request.status !== undefined && request.status !== '') {
                queryMatch["status"] = request.status;
            }

            if (request.globalFilter !== undefined && request.globalFilter !== '') {
                queryMatch['$or'] = [
                    { "name": { $regex: request.globalFilter, $options: "i" } },
                    { "code": { $regex: request.globalFilter, $options: "i" } },
                    { "description": { $regex: request.globalFilter, $options: "i" } }
                ]
            }

            return await this._profileModel.paginate(queryMatch, options);
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<Profile> {
        try {
            return await this._profileModel.findById({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByCode(code: string, customer_id: string): Promise<Profile> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${code}$`, 'i');
            return await this._profileModel.findOne({ code: caseInsensitiveQuery, customer_id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByName(name: string, customer_id: string): Promise<Profile> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${name}$`, 'i');
            return await this._profileModel.findOne({ name: caseInsensitiveQuery, customer_id: new Types.ObjectId(customer_id) }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async update(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile> {
        try {
            return await this._profileModel.findOneAndUpdate({ _id: id }, updateProfileDto, {
                new: true
            });
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async remove(id: string): Promise<Profile> {
        try {
            return await this._profileModel.findByIdAndRemove({ _id: id }).exec();;
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }
}