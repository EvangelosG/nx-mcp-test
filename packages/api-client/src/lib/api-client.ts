import { sharedUtils } from '@nx-mcp-test/shared-utils';

export function apiClient(): string {
  const utils = sharedUtils();
  return `api-client using ${utils}`;
}
