import { Injectable } from '@nestjs/common';
import { db } from './db';
import { team } from './schema';
import { and, eq } from 'drizzle-orm';

@Injectable()
export class TeamService {
  async ensureDefaultTeam(userId: string, displayName: string) {
    const existing = await db
      .select({ id: team.id })
      .from(team)
      .where(eq(team.ownerId, userId))
      .limit(1);
    if (existing.length > 0) return existing[0].id;

    const [created] = await db
      .insert(team)
      .values({ name: `${displayName}'s Team`, ownerId: userId })
      .returning({ id: team.id });
    return created.id;
  }
}


