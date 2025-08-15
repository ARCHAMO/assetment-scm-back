import { ERoles } from "@ENUM/roles.enum";
import { SetMetadata } from "@nestjs/common";

export const ROLES_KEY = 'roles';
export const Roles = (...role: ERoles[]) => SetMetadata(ROLES_KEY, role);
