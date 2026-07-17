import { User } from './user.entity';

export const USER_REPOSITORY = 'UserRepository';

export interface UserRepository {
  create(email: string, passwordHash: string): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
}
