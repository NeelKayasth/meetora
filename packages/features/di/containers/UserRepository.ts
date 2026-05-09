import { createContainer } from "@meetora/features/di/di";
import { moduleLoader as userRepositoryModuleLoader } from "@meetora/features/di/modules/User";
import type { UserRepository } from "@meetora/features/users/repositories/UserRepository";

const userRepositoryContainer = createContainer();

export function getUserRepository(): UserRepository {
  userRepositoryModuleLoader.loadModule(userRepositoryContainer);
  return userRepositoryContainer.get<UserRepository>(userRepositoryModuleLoader.token);
}
