import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MailModule } from './mail/mail.module';
import { TeamService } from './team.service';

@Module({
  imports: [AuthModule.forRoot(auth), MailModule],
  controllers: [AppController, UserController],
  providers: [AppService, TeamService],
})
export class AppModule {}


