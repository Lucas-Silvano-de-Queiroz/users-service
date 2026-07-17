import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthInfrastructureModule } from './modules/auth/infrastructure/auth.module';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthInfrastructureModule,
    UsersModule,
  ],
})
export class AppModule {}
