import { Controller, Get } from '@nestjs/common';

interface HealthResponse {
  service: string;
  status: 'ok';
  timestamp: string;
}

@Controller('health')
export class HealthController {
  @Get()
  getHealth(): HealthResponse {
    return {
      service: 'template-api',
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
