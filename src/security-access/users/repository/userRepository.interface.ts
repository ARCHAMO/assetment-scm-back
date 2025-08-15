import { User } from "../schemas/user.schema";
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { AggregatePaginateResult } from "mongoose";
import { JoinTableUserResponseDto } from "../dto/joinTable-user-response.dto";
import { LoginResponseDto } from "../dto/login-response.dto";

export const IUSER_REPOSITORY = 'IUserRepository';

export interface IUserRepository {
    create(createUserDto: CreateUserDto): Promise<User>;
    findAll(query: any): Promise<User[]>;
    findAllJoinTable(request: any): Promise<AggregatePaginateResult<JoinTableUserResponseDto>>;
    findById(id: string): Promise<User | null>;
    findByEmail(email: string): Promise<User | null>;
    findByIdentification(identification: string): Promise<User | null>;
    findByEmailWithPassword(email: string): Promise<LoginResponseDto>;
    login(email: string, password: string): Promise<User | null>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<User>;
    remove(id: string): Promise<User>;
}