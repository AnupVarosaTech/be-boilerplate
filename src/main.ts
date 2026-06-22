import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { WinstonModule } from 'nest-winston';
import { AppModule } from '@src/app.module';
import { winstonConfig } from '@src/logger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // Replace the built-in NestJS logger with Winston for all framework logs.
    logger: WinstonModule.createLogger(winstonConfig),
  });

  const config = app.get(ConfigService);

  // Security headers
  app.use(
    helmet({
      // Relax CSP so the GraphQL Sandbox works in development
      contentSecurityPolicy:
        config.get('nodeEnv') === 'production' ? undefined : false,
    }),
  );
  app.enableCors();

  // Global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger (REST docs)
  const swaggerConfig = new DocumentBuilder()
    .setTitle('NestJS Boilerplate API')
    .setDescription(
      'Production-ready NestJS boilerplate — Prisma · Redis · RabbitMQ · GraphQL · Swagger',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('api', app, SwaggerModule.createDocument(app, swaggerConfig));

  // RabbitMQ consumer (hybrid app — same process handles HTTP + events)
  app.connectMicroservice({
    transport: Transport.RMQ,
    options: {
      urls: [config.get<string>('rabbitmq.url')],
      queue: config.get<string>('rabbitmq.queue'),
      queueOptions: { durable: true },
    },
  });

  await app.startAllMicroservices();

  const port = config.get<number>('port') ?? 3000;
  await app.listen(port);

  app.get('winston').info(
    `App running on http://localhost:${port}  |  Swagger: /api  |  GraphQL: /graphql`,
  );
}
bootstrap();
