import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';
import { ConfigService } from '@nestjs/config';
import { PasswordHasher } from '../domain/password-hasher';

@Injectable()
export class Argon2PasswordHasher implements PasswordHasher {
  constructor(private readonly configService: ConfigService) {}

  async hash(password: string): Promise<string> {
    const pepper = this.configService.get<string>('APP_PEPPER');
    return argon2.hash(`${password}${pepper}`, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 4,
    });
  }

  async verify(password: string, hash: string): Promise<boolean> {
    const pepper = this.configService.get<string>('APP_PEPPER');
    return argon2.verify(hash, `${password}${pepper}`);
  }
}
