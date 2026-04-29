import {
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  WsResponse,
} from '@nestjs/websockets';
import { from, Observable, of, Subject, Subscriber } from 'rxjs';
import { concatMap, map, mergeMap, switchMap } from 'rxjs/operators';
import { Server } from 'socket.io';
import { SocketMessage } from '../../shared/db-entities/socket-message.entity';
import { StreamService } from './services/stream.service';
import { EventStatus, Side, Status } from '@em-cms/em-models';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class SocketEventsGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server | undefined;
  private users = 0;

  constructor(private streamService: StreamService) {}

  async handleConnection() {
    // A client has connected
    this.users++;
    // Notify connected clients of current users
    this.server?.emit('users', this.users);
  }

  async handleDisconnect() {
    // A client has disconnected
    this.users--;
    // Notify connected clients of current users
    this.server?.emit('users', this.users);

    //this.streamService.destroySubscription();
  }

  // Simple socket messages - broadcast to all clients
  @SubscribeMessage('cast')
  async onChat(client: { broadcast: { emit: (arg0: string, arg1: unknown) => void; }; }, cast: unknown) {
    client.broadcast.emit('cast', cast);
  }

  @SubscribeMessage('send-cast')
  async sendCast(@MessageBody() cast: SocketMessage): Promise<EventStatus> {
    return this.streamService.sendCast(cast);
  }

  @SubscribeMessage('get-active-casts')
  async getActiveCasts(targetUserId: string): Promise<SocketMessage[]> {
    return this.streamService.getActiveCasts(targetUserId);
  }

  @SubscribeMessage('cancel-cast')
  async cancelCast(
    originatorUserId: string,
    bondId: string,
    side: Side,
  ): Promise<EventStatus> {
    return this.streamService.cancelCast(originatorUserId, bondId, side);
  }

  @SubscribeMessage('stream-casts')
  streamCasts(
    @MessageBody() targetUserId: string,
  ): Observable<WsResponse<SocketMessage>> {
    return new Observable((sub) => {
      this.streamService.castStream$.subscribe((cast) => {
        if (cast?.targetUserIds?.includes(Number(targetUserId))) {
          sub.next({ event: 'stream-casts', data: cast });
        }
      });
    });
  }

  @SubscribeMessage('do-all')
  doAllTest(@MessageBody() targetUserId: string): Observable<WsResponse<SocketMessage> | undefined> {
    const castsStream: SocketMessage[] = [];
    this.streamService.castStream$.subscribe((cast) => {
      castsStream.push(cast);
    });

    for (let index = 0; index < 20; index++) {
      this.streamService.sendCast({
        castId: `cast-id-${index}`,
        originatorUserId: 12233,
        bondId: index,
        side: Side.Buy,
        price: 123488,
        quantity: 10,
        status: Status.Active,
        targetUserIds: [12233, 44444],
      } as SocketMessage);
    }

    this.streamService.cancelCast('12233', '1', Side.Buy);
    this.streamService.cancelCast('12233', '4', Side.Buy);
    this.streamService.cancelCast('12233', '10', Side.Buy);

    return from(castsStream).pipe(
      map((cast) => {
        if (cast?.targetUserIds?.includes(Number(targetUserId))) {
          return { event: 'do-all', data: cast };
        }
        return undefined;
      }),
    );
  }
}
