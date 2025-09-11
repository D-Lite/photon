import { betterAuth } from 'better-auth';
import { username } from 'better-auth/plugins';
import { Pool } from 'pg';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

const databaseUrl = process.env.DATABASE_URL ?? '';

let mailQueue: Queue | null = null;
export const setMailQueue = (queue: Queue) => {
  mailQueue = queue;
};

export const auth: ReturnType<typeof betterAuth> = betterAuth({
  database: new Pool({
    connectionString: databaseUrl as string,
    ssl: databaseUrl.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  emailVerification: {
    async sendVerificationEmail({ user, url }, _request) {
      if (!mailQueue) {
        console.warn('Mail queue not initialized. Skipping email send.');
        return;
      }
      await mailQueue.add('send', {
        to: user.email,
        subject: 'Verify your email address',
        text: `Click the link to verify your email: ${url}`,
        html: `<p>Click the link to verify your email:</p><p><a href="${url}">${url}</a></p>`,
      });
    },
  },
  plugins: [username()],
});


