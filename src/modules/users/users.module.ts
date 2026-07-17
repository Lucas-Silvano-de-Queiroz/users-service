import { Module } from '@nestjs/common';
import { DrizzleUserRepository } from './infrastructure/user.repository';
import { USER_REPOSITORY } from './domain/user.repository';

@Module({
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: DrizzleUserRepository,
    },
  ],
  exports: [USER_REPOSITORY],
})
export class UsersModule {}
