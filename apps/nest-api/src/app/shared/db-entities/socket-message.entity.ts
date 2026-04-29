import { Side, Status } from '@em-cms/em-models';

export class SocketMessage {
  castId?: string;
  originatorUserId: number | undefined;
  bondId: number | undefined;
  side: Side | undefined;
  price?: number;
  quantity?: number;
  status: Status | undefined;
  targetUserIds: number[] | undefined;
  createdAt?: Date;
  updatedAt?: Date;
}
