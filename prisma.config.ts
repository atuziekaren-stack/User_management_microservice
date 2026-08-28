import { defineConfig } from '@prisma/config';

const databaseUrl = (globalThis as typeof globalThis & {
  process?: { env?: { DATABASE_URL?: string } };
}).process?.env?.DATABASE_URL;

export default defineConfig({
  datasource: {
    url: databaseUrl || 'file:./dev.db',
  },
});