import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CMSModule } from './modules/cms/cms.module';
import { SocketEventsModule } from './modules/socket-events/socket-events.module';
import { AuthModule } from './modules/auth/auth.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
    }),
    CMSModule,
    SocketEventsModule,
    AuthModule,
    AdminModule,
    //GrpcModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
