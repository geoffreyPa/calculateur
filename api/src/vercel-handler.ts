import { NestFactory } from '@nestjs/core';
import { ValidationPipe, INestApplication } from '@nestjs/common';
import { AppModule } from './app.module';
import helmet from 'helmet';

let cachedApp: INestApplication | null = null;

export async function initApp(): Promise<INestApplication> {
  if (cachedApp) return cachedApp;

  const app = await NestFactory.create(AppModule, {
    logger: process.env['VERCEL'] ? false : ['log', 'error', 'warn'],
  });

  app.use(helmet({ contentSecurityPolicy: false }));
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: false }),
  );

  const corsOrigins = process.env['CORS_ORIGINS']?.split(',').map((o) => o.trim()) ?? [
    'http://localhost:3000',
    'http://localhost:3002',
  ];

  app.enableCors({
    origin: (origin: string | undefined, callback: (err: null, allow: boolean) => void) => {
      if (!origin) return callback(null, true);
      if (corsOrigins.includes(origin) || corsOrigins.includes('*')) return callback(null, true);
      callback(null, false);
    },
    credentials: true,
  });

  await app.init();
  cachedApp = app;
  return app;
}
