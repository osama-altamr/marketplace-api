import { Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';

@Injectable()
export class AuthJwtService {
  constructor(private readonly nestJwtService: NestJwtService) {}

  create(payload: { sub: string; email: string; role: string }): string {
    return this.nestJwtService.sign(payload);
  }
}
