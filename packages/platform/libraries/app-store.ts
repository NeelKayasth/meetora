import getEnabledAppsFromCredentials from "@meetora/app-store/_utils/getEnabledAppsFromCredentials";
import getApps, { type CredentialDataWithTeamName } from "@meetora/app-store/utils";
import handleDeleteCredential from "@meetora/features/credentials/handleDeleteCredential";

export type { TDependencyData } from "@meetora/app-store/_appRegistry";
export { BuildCalendarService } from "@meetora/app-store/applecalendar/lib";
export { BuildCalendarService as BuildIcsFeedCalendarService } from "@meetora/app-store/ics-feedcalendar/lib";
export type { CredentialOwner } from "@meetora/app-store/types";
export type { CredentialDataWithTeamName, LocationOption } from "@meetora/app-store/utils";
export { getAppFromSlug } from "@meetora/app-store/utils";

export { getApps };

export { handleDeleteCredential };

export type { App } from "@meetora/types/App";

export { getEnabledAppsFromCredentials };

export type { ConnectedApps } from "@meetora/app-store/_utils/getConnectedApps";
export { getConnectedApps } from "@meetora/app-store/_utils/getConnectedApps";
export { OAuth2UniversalSchema } from "@meetora/app-store/_utils/oauth/universalSchema";
export {
  CalendarAppDelegationCredentialClientIdNotAuthorizedError,
  CalendarAppDelegationCredentialConfigurationError,
  CalendarAppDelegationCredentialError,
  CalendarAppDelegationCredentialInvalidGrantError,
  CalendarAppDelegationCredentialNotSetupError,
  CalendarAppError,
} from "@meetora/lib/CalendarAppError";
export type { TServiceAccountKeySchema } from "@meetora/prisma/zod-utils";
export type { AppsStatus } from "@meetora/types/Calendar";
export type { CredentialPayload } from "@meetora/types/Credential";

// Delegation credentials removed (EE feature) — stub for API v2
export const DelegationCredentialRepository = {
  findByIdIncludeSensitiveServiceAccountKey(_args: {
    id: string;
  }): Promise<{ serviceAccountKey: { client_email: string; private_key: string } | null } | null> {
    return Promise.resolve(null);
  },
};

export { getUsersCredentialsIncludeServiceAccountKey } from "@meetora/app-store/delegationCredential";

// enrichUserWithDelegationConferencingCredentialsWithoutOrgId removed (EE feature) — stub for API v2
export async function enrichUserWithDelegationConferencingCredentialsWithoutOrgId(_args: {
  user: { credentials: unknown[]; [key: string]: unknown };
}): Promise<{ credentials: unknown[] }> {
  return { credentials: (_args.user.credentials as unknown[]) || [] };
}
