import { Controller, Get, UseGuards } from '@nestjs/common';
import { AuthGuard, Session, UserSession } from '@thallesp/nestjs-better-auth';
import { TeamService } from './team.service';

@Controller('users')
@UseGuards(AuthGuard)
export class UserController {
  constructor(private readonly teamService: TeamService) {}
  @Get('me')
  async getProfile(@Session() session: UserSession) {
    const user = session.user;
    if (user) {
      await this.teamService.ensureDefaultTeam(user.id, user.name ?? 'User');
    }
    return { user };
  }
}


