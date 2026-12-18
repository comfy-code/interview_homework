import { Logger } from '../logger';
import type { Sdk } from '../../.mesh';

export type ContextType = {
  requestId: string;
  logger: Logger;
  request: Request;
  client: string | null;
  meshSDK: Sdk;
};
