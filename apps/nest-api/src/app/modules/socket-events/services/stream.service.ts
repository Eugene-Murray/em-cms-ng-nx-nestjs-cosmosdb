import { Injectable } from '@nestjs/common';
import { Subject } from 'rxjs';
import { SocketMessage } from '../../../shared/db-entities/socket-message.entity';
import { EventStatus, Side, Status } from '@em-cms/em-models';


@Injectable()
export class StreamService {
  private castsSubject = new Subject<SocketMessage>();
  private casts: SocketMessage[] = [];

  public castStream$ = this.castsSubject.asObservable();

  public sendCast(cast: SocketMessage): EventStatus {
    this.casts.push(cast);
    this.castsSubject.next(cast);
    return EventStatus.Success;
  }

  public getActiveCasts(targetUserId: string): SocketMessage[] {
    return this.casts.filter((cast) => {
      if (cast?.targetUserIds?.includes(Number(targetUserId)) &&
        cast.status === Status.Active) {
        return cast;
      }
      return null;
    });
  }

  public cancelCast(
    originatorUserId: string,
    bondId: string,
    side: Side,
  ): EventStatus {
    const cancelCast = this.casts.find(
      (cast) =>
        cast.originatorUserId === Number(originatorUserId) &&
        cast.bondId === Number(bondId) &&
        cast.side === side,
    );
    if (cancelCast) {
      cancelCast.status = Status.Canceled;
      this.casts.push(cancelCast);
      this.castsSubject.next(cancelCast);
      return EventStatus.Success;
    }
    return EventStatus.Error;
  }



  public destroySubscription(): void {
    this.castsSubject.unsubscribe();
  }
}
