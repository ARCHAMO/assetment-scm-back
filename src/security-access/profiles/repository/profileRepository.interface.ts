import { AggregatePaginateResult } from "mongoose";
import { CreateProfileDto } from "../dto/create-profile.dto";
import { Profile } from "../schemas/profile.schema";
import { UpdateProfileDto } from "../dto/update-profile.dto";

export const IPROFILE_REPOSITORY = 'IProfileRepository';

export interface IProfileRepository {
    create(createProfileDto: CreateProfileDto): Promise<Profile>;
    findAll(request: any): Promise<AggregatePaginateResult<Profile>>;
    findById(id: string): Promise<Profile | null>;
    findByCode(code: string, customer_id: string): Promise<Profile | null>;
    findByName(name: string, customer_id: string): Promise<Profile | null>;
    update(id: string, updateProfileDto: UpdateProfileDto): Promise<Profile>;
    remove(id: string): Promise<Profile>;
}