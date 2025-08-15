import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { PaginateModel, PaginateOptions, AggregatePaginateResult } from "mongoose";
import { Request } from 'express';
import { Menu, MenuDocument } from "../schemas/menu.schema";
import { CreateMenuDto } from "../dto/create-menu.dto";
import { IMenuRepository } from "./menuRepository.interface";
import { UpdateMenuDto } from "../dto/update-menu.dto";
import { EErrors, ErrorManager } from "@UTILS/error.manager";

@Injectable()
export class MenuRepositoryImpl implements IMenuRepository {

    constructor(
        @InjectModel(Menu.name) private _menuModel: PaginateModel<MenuDocument>,
    ) { }

    async create(createMenuDto: CreateMenuDto): Promise<Menu> {
        try {
            const createMenu = new this._menuModel(createMenuDto);
            return await createMenu.save();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findAll(request: any): Promise<AggregatePaginateResult<Menu>> {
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
                    { "routerLink": { $regex: request.globalFilter, $options: "i" } },
                    { "label": { $regex: request.globalFilter, $options: "i" } }
                ]
            }

            return await this._menuModel.paginate(queryMatch, options);
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findById(id: string): Promise<Menu> {
        try {
            return await this._menuModel.findById({ _id: id }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByUrl(url: string): Promise<Menu> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${url}$`, 'i');
            return await this._menuModel.findOne({ url: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async findByLabel(label: string): Promise<Menu> {
        try {
            const caseInsensitiveQuery = new RegExp(`^${label}$`, 'i');
            return await this._menuModel.findOne({ label: caseInsensitiveQuery }).exec();
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async update(id: string, updatePermissionDto: UpdateMenuDto): Promise<Menu> {
        try {
            return await this._menuModel.findOneAndUpdate({ _id: id }, updatePermissionDto, {
                new: true
            });
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }

    async remove(id: string): Promise<Menu> {
        try {
            return await this._menuModel.findByIdAndRemove({ _id: id }).exec();;
        } catch (error) {
      console.log(error.message);
      throw new ErrorManager({ type: 'INTERNAL_SERVER_ERROR', message: EErrors.GENERIC_DATABASE });
        }
    }
}