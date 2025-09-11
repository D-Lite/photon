import { pgTable, text, timestamp, uuid, index } from 'drizzle-orm/pg-core';

export const team = pgTable(
  'team',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    ownerId: text('owner_id').notNull(),
    createdAt: timestamp('created_at', { withTimezone: false }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: false }).defaultNow().notNull(),
  },
  (t) => ({
    ownerIdx: index('team_owner_id_idx').on(t.ownerId),
  }),
);


