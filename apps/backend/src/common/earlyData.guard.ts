import { CanActivate, ExecutionContext, HttpException, Injectable } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class EarlyDataGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Since NestJS 12 global guards also run for WebSocket gateway messages, which have no HTTP request.
    if (context.getType() !== 'http') {
      return true;
    }

    const request = context.switchToHttp().getRequest<Request>();

    const earlyData = request.headers['early-data'];

    if (!earlyData || earlyData !== '1') {
      return true;
    }

    const isWebSocket =
      request.headers['upgrade'] &&
      request.headers['upgrade'].toString().toLowerCase() === 'websocket';

    if (isWebSocket) {
      return true;
    }

    const safeMethods = ['GET', 'HEAD', 'OPTIONS'];

    if (!safeMethods.includes(request.method)) {
      throw new HttpException('Too Early', 425);
    }

    return true;
  }
}
