import type { RequestHandler } from 'express';

export type TrustProxySetting = boolean | number | string;

const DEFAULT_PRODUCTION_TRUST_PROXY = 'loopback, linklocal, uniquelocal';
const SECURITY_HEADERS = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-site',
  'Origin-Agent-Cluster': '?1',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), xr-spatial-tracking=()',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-DNS-Prefetch-Control': 'off',
  'X-Frame-Options': 'DENY',
} as const;

export function createSecurityHeadersMiddleware(env: NodeJS.ProcessEnv): RequestHandler {
  const headers = resolveSecurityHeaders(env);

  return (_request, response, next) => {
    for (const [name, value] of Object.entries(headers)) {
      response.setHeader(name, value);
    }
    next();
  };
}

export function resolveCorsOrigins(env: NodeJS.ProcessEnv): boolean | string[] {
  const origins = readCsvEnv(env, 'CORS_ORIGIN');
  return origins.length > 0 ? origins : true;
}

export function resolveSecurityHeaders(env: NodeJS.ProcessEnv): Readonly<Record<string, string>> {
  if (env['NODE_ENV'] !== 'production') {
    return SECURITY_HEADERS;
  }

  return {
    ...SECURITY_HEADERS,
    'Strict-Transport-Security': 'max-age=31536000',
  };
}

export function resolveTrustProxySetting(env: NodeJS.ProcessEnv): TrustProxySetting {
  const value = readEnv(env, 'TRUST_PROXY');
  if (!value) {
    return env['NODE_ENV'] === 'production' ? DEFAULT_PRODUCTION_TRUST_PROXY : false;
  }

  const normalizedValue = value.toLowerCase();
  if (normalizedValue === 'true') {
    return true;
  }
  if (normalizedValue === 'false') {
    return false;
  }

  if (/^\d+$/.test(value)) {
    return Number(value);
  }
  if (/^-/.test(value)) {
    throw new Error('TRUST_PROXY must be false, true, a non-negative hop count, or a proxy list.');
  }

  return value;
}

function readCsvEnv(env: NodeJS.ProcessEnv, key: string): string[] {
  return (env[key] ?? '')
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function readEnv(env: NodeJS.ProcessEnv, key: string): string | null {
  const value = env[key]?.trim();
  return value ? value : null;
}
