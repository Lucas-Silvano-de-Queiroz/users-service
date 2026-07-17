import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthenticateUser } from '../application/authenticate-user.usecase';
import { RegisterUser } from '../application/register-user.usecase';
import { AuthController } from '../presentation/auth.controller';
import { JwtStrategy } from './jwt.strategy';
import { Argon2PasswordHasher } from './argon2-password-hasher';
import { PASSWORD_HASHER } from '../domain/password-hasher';
import { UsersModule } from '../../users/users.module';

@Module({
  imports: [
    ConfigModule,
    PassportModule,
    UsersModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET', 'secret'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1h'),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [
    RegisterUser,
    AuthenticateUser,
    JwtStrategy,
    {
      provide: PASSWORD_HASHER,
      useClass: Argon2PasswordHasher,
    },
  ],
  exports: [RegisterUser, AuthenticateUser],
})
export class AuthInfrastructureModule {}
