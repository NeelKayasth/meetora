// Organizations are not available in community edition
// Only getBookerBaseUrlSync is kept as it's used for URL generation

import { CAL_URL } from "@meetora/lib/constants";

export function getBookerBaseUrlSync(_orgSlug: string | null): string {
  return CAL_URL;
}

// Stub billing service for API v2 — org billing removed in community edition
class ActiveUserBillingServiceStub {
  async getActiveUserCountForPlatformOrg(
    _subscriptionId: string,
    _invoiceStart: Date,
    _invoiceEnd: Date
  ): Promise<number> {
    return 0;
  }
}

const activeUserBillingServiceStub = new ActiveUserBillingServiceStub();

export function getActiveUserBillingService(): ActiveUserBillingServiceStub {
  return activeUserBillingServiceStub;
}
