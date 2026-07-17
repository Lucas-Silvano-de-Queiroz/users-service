import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PasswordHasher, PASSWORD_HASHER } from '../domain/password-hasher';
import { UserRepository, USER_REPOSITORY } from '../../users/domain/user.repository';
import { AuthToken } from '../domain/auth-token';

@Injectable()
export class AuthenticateUser {
  constructor(
    @Inject(USER_REPOSITORY) private readonly userRepository: UserRepository,
    @Inject(PASSWORD_HASHER) private readonly passwordHasher: PasswordHasher,
    private readonly jwtService: JwtService,
  ) {}

  async execute(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      return null;
    }

    const passwordIsValid = await this.passwordHasher.verify(password, user.passwordHash);
    if (!passwordIsValid) {
      return null;
    }

    const accessToken = this.jwtService.sign({ sub: user.id, email: user.email });
    return new AuthToken(accessToken);
  }
}
