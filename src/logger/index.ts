import winston from 'winston';

export class Logger {
  private winston: ReturnType<typeof winston.createLogger>;
  requestId: string = '';
  client: string | null = null;

  constructor() {
    this.winston = winston.createLogger({
      level: 'info',
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
      transports: [new winston.transports.Console()],
    });
  }

  setRequestId(requestId: string) {
    this.requestId = requestId;
  }

  setClient(client: string | null) {
    this.client = client;
  }

  private withContext(meta?: object | string): object {
    const details = typeof meta === 'string' ? { detail: meta } : meta ?? {};
    return {
      ...details,
      requestId: this.requestId,
      client: this.client,
    };
  }

  info(message: string, meta?: object | string) {
    this.winston.info(message, this.withContext(meta));
  }

  error(message: string, meta?: object | string) {
    this.winston.error(message, this.withContext(meta));
  }

  warn(message: string, meta?: object | string) {
    this.winston.warn(message, this.withContext(meta));
  }
}
