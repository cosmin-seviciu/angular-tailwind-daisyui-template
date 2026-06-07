import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../generated/prisma/client';

const DEFAULT_DATABASE_URL = 'postgresql://template:template@localhost:5432/template';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      adapter: new PrismaPg({
        connectionString: resolveDatabaseUrl(process.env),
      }),
    });
  }

  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}

function resolveDatabaseUrl(env: NodeJS.ProcessEnv): string {
  const databaseUrl = env['DATABASE_URL']?.trim();
  if (databaseUrl) {
    return databaseUrl;
  }

  if (env['NODE_ENV'] === 'production') {
    throw new Error('DATABASE_URL is required when NODE_ENV=production.');
  }

  return DEFAULT_DATABASE_URL;
}
