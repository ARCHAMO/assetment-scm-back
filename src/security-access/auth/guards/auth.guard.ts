import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { jwtConstants } from '../constants/jwt.constant';
import { ErrorManager } from '@UTILS/error.manager';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(
    private readonly _jwtService: JwtService
  ) { }

  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = this.extractTokenFromHeader(request);

    try {
      if (!token) {
        throw new ErrorManager({ type: 'UNAUTHORIZED', message: 'No esta autorizado.' });
      }

      const payload = await this._jwtService.verify(token, {
        secret: jwtConstants.secret,
      });
      request.user = payload;

    } catch (error) {
      return false;
    }
    return true;
  }

  private extractTokenFromHeader(request: Request) {
    const [type, token] = request.headers.authorization?.split(" ") ?? [];
    return type === "Bearer" ? token : undefined;
  }

}
