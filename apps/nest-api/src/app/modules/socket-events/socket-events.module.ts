import { Module } from '@nestjs/common';
import { SocketEventsGateway } from './socket-events.gateway';
import { StreamService } from './services/stream.service';

@Module({
  providers: [SocketEventsGateway, StreamService],
})
export class SocketEventsModule {}
