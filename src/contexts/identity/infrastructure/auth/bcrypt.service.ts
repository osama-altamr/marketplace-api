import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { authConfig } from '../../../../shared/config/auth.config';

@Injectable()
export class BcryptService {
  private readonly saltRounds: number;

  constructor() {
    this.saltRounds = authConfig().password.saltRounds;
  }

  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.saltRounds);
  }

  verify(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
