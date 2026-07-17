import { Inject, Injectable } from '@nestjs/common';
import { UserRepository, USER_REPOSITORY } from '../../users/domain/user.repository';
import { PasswordHasher, PASSWORD_HASHER } from '../domain/password-hasher';

@Injectable()
export class RegisterUser {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly passwordHasher: PasswordHasher,
  ) {}

  async execute(email: string, password: string) {
    const passwordHash = await this.passwordHasher.hash(password);
    return this.userRepository.create(email, passwordHash);
  }
}
