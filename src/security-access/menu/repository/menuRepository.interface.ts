import { AggregatePaginateResult } from "mongoose";
import { CreateMenuDto } from "../dto/create-menu.dto";
import { Menu } from "../schemas/menu.schema";
import { UpdateMenuDto } from "../dto/update-menu.dto";

export const IMENU_REPOSITORY = 'IMenuRepository';

export interface IMenuRepository {
    create(createMenuDto: CreateMenuDto): Promise<Menu>;
    findAll(request: any): Promise<AggregatePaginateResult<Menu>>;
    findById(id: string): Promise<Menu | null>;
    findByUrl(url: string): Promise<Menu | null>;
    findByLabel(label: string): Promise<Menu | null>;
    update(id: string, updateMenuDto: UpdateMenuDto): Promise<Menu>;
    remove(id: string): Promise<Menu>;
}