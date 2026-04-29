import { IUser } from "../../entities/user-interfaces";

export interface IAdminGetAllUsersDto {
  users: IUser[];
}

export interface IAdminGetUserByEmailDto {
  email: string;
  user: IUser;
}

export interface IAdminGetUserByIdDto {
  id: string;
  user: IUser;
}

export interface IAdminCreateUserDto {
  user: IUser;
}

export interface IAdminEditUserDto {
  user: IUser;
}
