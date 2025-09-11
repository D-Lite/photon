import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [AuthModule.forRoot(auth)],
  controllers: [AppController, UserController],
  providers: [AppService],
})
export class AppModule {}


