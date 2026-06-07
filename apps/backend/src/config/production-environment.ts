const REQUIRED_PRODUCTION_KEYS = ['CORS_ORIGIN', 'DATABASE_URL', 'JWT_SECRET'] as const;

const WEAK_JWT_SECRET_VALUES = new Set([
  'template-local-development-secret-change-me',
  'replace-with-at-least-32-random-characters',
]);

export function validateProductionEnvironment(env: NodeJS.ProcessEnv): void {
  if (env['NODE_ENV'] !== 'production') {
    return;
  }

  const missingKeys = REQUIRED_PRODUCTION_KEYS.filter((key) => !readEnv(env, key));
  if (missingKeys.length > 0) {
    throw new Error(`Missing required production environment variables: ${missingKeys.join(', ')}`);
  }

  validateProductionCorsOrigin(readEnv(env, 'CORS_ORIGIN') ?? '');
  validateProductionDatabaseUrl(readEnv(env, 'DATABASE_URL') ?? '');
  validateProductionJwtSecret(readEnv(env, 'JWT_SECRET') ?? '');
}

function validateProductionCorsOrigin(value: string): void {
  const origins = value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (origins.length === 0) {
    throw new Error('CORS_ORIGIN must include at least one HTTPS origin in production.');
  }

  const invalidOrigins = origins.filter(
    (origin) => !origin.startsWith('https://') || /localhost|127\.0\.0\.1/i.test(origin),
  );
  if (invalidOrigins.length > 0) {
    throw new Error(`Invalid production CORS_ORIGIN entries: ${invalidOrigins.join(', ')}`);
  }
}

function validateProductionDatabaseUrl(value: string): void {
  if (/localhost|127\.0\.0\.1/i.test(value)) {
    throw new Error('DATABASE_URL must not point to localhost in production.');
  }
}

function validateProductionJwtSecret(value: string): void {
  if (value.length < 32 || WEAK_JWT_SECRET_VALUES.has(value)) {
    throw new Error('JWT_SECRET must be a strong random value in production.');
  }
}

function readEnv(env: NodeJS.ProcessEnv, key: string): string | null {
  const value = env[key]?.trim();
  return value ? value : null;
}
