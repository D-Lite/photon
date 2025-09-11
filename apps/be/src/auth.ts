import { betterAuth } from 'better-auth';
import { username } from 'better-auth/plugins';
import { Pool } from 'pg';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Injectable } from '@nestjs/common';
require("dotenv").config();


const databaseUrl = process.env.DATABASE_URL ?? '';
console.log('databaseUrl', process.env.DATABASE_URL as string);
if (!databaseUrl) {
  throw new Error('DATABASE_URL environment variable is required');
}

let mailQueue: Queue | null = null;
export const setMailQueue = (queue: Queue) => {
  mailQueue = queue;
};

export const auth: ReturnType<typeof betterAuth> = betterAuth({
  database: new Pool({
    connectionString: databaseUrl as string,
    ssl: databaseUrl.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
  }),
  trustedOrigins: (process.env.TRUSTED_ORIGINS ?? 'http://localhost:3000,http://localhost:3001')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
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


