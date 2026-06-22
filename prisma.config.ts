// Prisma 7 configuration — used by CLI commands (migrate, studio, generate).
// The runtime PrismaService passes datasourceUrl directly to the PrismaClient constructor.
import { defineConfig } from 'prisma/config';

export default defineConfig({
  // DATABASE_URL is loaded from .env by the Prisma CLI automatically.
  datasource: {
    url: process.env.DATABASE_URL,
  },
});
