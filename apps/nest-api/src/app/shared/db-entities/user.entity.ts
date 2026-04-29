import { UserRoles } from "@em-cms/em-models";

export interface PersistedPassword {
  salt: string;
  hash: string;
  iterations: number;
}

export class User {
  id: string | undefined;
  userId?: string;
  siteId: string | undefined;
  siteName: string | undefined;
  firstName: string | undefined;
  lastName: string | undefined;
  email: string | undefined;
  password?: PersistedPassword;
  userRole: UserRoles | string | undefined;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
