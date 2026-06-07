import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import cookieParser = require('cookie-parser');

import { AppModule } from './app.module';
import {
  createSecurityHeadersMiddleware,
  resolveCorsOrigins,
  resolveTrustProxySetting,
} from './config/http-security';
import { validateProductionEnvironment } from './config/production-environment';

import type { Express } from 'express';
import type { NestExpressApplication } from '@nestjs/platform-express';

const DEFAULT_PORT = 3000;

async function bootstrap(): Promise<void> {
  validateProductionEnvironment(process.env);

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const expressApp = app.getHttpAdapter().getInstance() as Express;

  expressApp.disable('x-powered-by');
  expressApp.set('trust proxy', resolveTrustProxySetting(process.env));

  app.use(createSecurityHeadersMiddleware(process.env));
  app.use(cookieParser());
  app.enableCors({
    credentials: true,
    origin: resolveCorsOrigins(process.env),
  });

  const port = Number(process.env['PORT'] ?? DEFAULT_PORT);
  await app.listen(Number.isFinite(port) ? port : DEFAULT_PORT);
}

void bootstrap();
