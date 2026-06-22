import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { configuration, envValidationSchema } from '@src/config';
import { PrismaModule } from '@src/prisma';
import { RedisModule } from '@src/redis';
import { MessagingModule } from '@src/messaging';
import { AuthModule, JwtAuthGuard } from '@src/auth';
import { UsersModule } from '@src/users';
import { HealthModule } from '@src/health';
import { AllExceptionsFilter, LoggingInterceptor, ResponseTransformInterceptor } from '@src/common';
import { LoggerModule } from '@src/logger';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      validationSchema: envValidationSchema,
      validationOptions: { abortEarly: false },
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      context: ({ req }: { req: unknown }) => ({ req }),
    }),
    LoggerModule,
    PrismaModule,
    RedisModule,
    MessagingModule,
    AuthModule,
    UsersModule,
    HealthModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ResponseTransformInterceptor },
    // Protects all REST routes and GraphQL resolvers by default.
    // Use @Public() to opt out, @Roles() to restrict further.
    { provide: APP_GUARD, useClass: JwtAuthGuard },
  ],
})
export class AppModule {}
