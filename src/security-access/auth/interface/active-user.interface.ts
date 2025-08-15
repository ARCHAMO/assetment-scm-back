import { ERoles } from "@ENUM/roles.enum";
import { Request } from "express";

export interface IActiveUser {
    _id: string;
    email: string;
    roles: ERoles[];
    customer_id: string;
    request: Request;
    profile: string;
}