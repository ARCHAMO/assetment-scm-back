import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { ERoles } from '@ENUM/roles.enum';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(
    private readonly _reflector: Reflector
  ) { }

  canActivate(
    context: ExecutionContext,
  ): boolean {
    const requiredRoles = this._reflector.getAllAndOverride(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (user.profile === ERoles.ADMIN.toUpperCase()) {
      return true;
    }

    return requiredRoles.includes(user.profile);
  }
}
