import { Request } from 'express';
import { CreateTypeNotificationDto } from '../dto/create-type-notification.dto';
import { TypeNotification } from '../schemas/type-notification.schema';
import { UpdateTypeNotificationDto } from '../dto/update-type-notification.dto';
import { AggregatePaginateResult } from 'mongoose';

export const ITYPENOTIFICATION_REPOSITORY = 'ITypeNotificationRepository';

export interface ITypeNotificationRepository {
    create(createTypeNotificationDto: CreateTypeNotificationDto): Promise<TypeNotification>;
    findAll(request: Request): Promise<AggregatePaginateResult<TypeNotification>>;
    findById(id: string): Promise<TypeNotification | null>;
    findByCode(code: string): Promise<TypeNotification | null>;
    findByName(name: string): Promise<TypeNotification | null>;
    update(id: string, updateTypeNotificationDto: UpdateTypeNotificationDto): Promise<TypeNotification>;
    remove(id: string): Promise<TypeNotification>;
}