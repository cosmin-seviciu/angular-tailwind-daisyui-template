import 'dotenv/config';

import { defineConfig } from 'prisma/config';

const DEFAULT_DATABASE_URL = 'postgresql://template:template@localhost:5432/template';

function resolveDatabaseUrl(): string {
  const databaseUrl = process.env['DATABASE_URL']?.trim();
  if (databaseUrl) {
    return databaseUrl;
  }

  if (process.env['NODE_ENV'] === 'production') {
    throw new Error('DATABASE_URL is required when NODE_ENV=production.');
  }

  return DEFAULT_DATABASE_URL;
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: resolveDatabaseUrl(),
  },
});
