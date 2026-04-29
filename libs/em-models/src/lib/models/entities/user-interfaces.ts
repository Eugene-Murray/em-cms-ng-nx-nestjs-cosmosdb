import { UserRoles } from "../enums/enums";

// TODO: Sort out all this user interfaces and classes.
// Move to shared ?

export interface PersistedPassword {
  salt: string;
  hash: string;
  iterations: number;
}

export interface IUser {
  userId?: string;
  siteId?: string;
  siteName?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: PersistedPassword;
  passwordString?: string;
  userRole?: UserRoles | string; // TODO: set server side
  createdAt?: Date;
  updatedAt?: Date;
}
