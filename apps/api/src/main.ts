/**
 * mPower Platform API entrypoint
 * NestJS + Prisma + CQRS + WebSocket + OpenAPI
 * Production patterns: tenant context via ALS + middleware, outbox ready, throttler, validation
 */
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  // Global validation (class-validator)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  // CORS for local dev (tighten in prod)
  app.enableCors({
    origin: ['http://localhost:4200', 'http://localhost:4300'],
    credentials: true,
  });

  // OpenAPI / Swagger
  const config = new DocumentBuilder()
    .setTitle('AetherCC / mPower Platform API')
    .setDescription('Production-grade multi-tenant CCaaS APIs')
    .setVersion('0.1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`🚀 API ready on http://localhost:${port}/api/docs`);
}

bootstrap();
