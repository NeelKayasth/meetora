import { getBookingForReschedule } from "@meetora/features/bookings/lib/get-booking";
import getAllUserBookings from "@meetora/features/bookings/lib/getAllUserBookings";
import { getBookingFieldsWithSystemFields } from "@meetora/features/bookings/lib/getBookingFields";
import getBookingInfo from "@meetora/features/bookings/lib/getBookingInfo";
import handleCancelBooking from "@meetora/features/bookings/lib/handleCancelBooking";
import handleMarkNoShow from "@meetora/features/handleMarkNoShow";
import { getTranslation } from "@meetora/i18n/server";
import { symmetricDecrypt, symmetricEncrypt } from "@meetora/lib/crypto";
import type { Prisma } from "@meetora/prisma/client";
import { credentialForCalendarServiceSelect } from "@meetora/prisma/selects/credential";
import { paymentDataSelect } from "@meetora/prisma/selects/payment";

export { slugify } from "@meetora/lib/slugify";
export { slugifyLenient } from "@meetora/lib/slugify-lenient";
export { getBookingForReschedule };

export { getWebhookProducer } from "@meetora/features/di/webhooks/containers/webhook";
export { getUsernameList } from "@meetora/features/eventtypes/lib/defaultEvents";
export {
  DEFAULT_WEBHOOK_VERSION,
  WebhookVersion,
} from "@meetora/features/webhooks/lib/interface/IWebhookRepository";
export type { IWebhookProducerService } from "@meetora/features/webhooks/lib/interface/WebhookProducerService";
export {
  AttributeType,
  CreationSource,
  MembershipRole,
  PeriodType,
  SchedulingType,
  TimeUnit,
  WebhookTriggerEvents,
} from "@meetora/prisma/enums";
export type { CalendarEvent, EventBusyDate } from "@meetora/types/Calendar";

export { handleMarkNoShow };

export type {
  BookingCreateBody,
  BookingResponse,
} from "@meetora/features/bookings/types";
export type { ConnectedCalendar } from "@meetora/features/calendars/lib/CalendarManager";
export {
  getBusyCalendarTimes,
  updateEvent,
} from "@meetora/features/calendars/lib/CalendarManager";
export type { ConnectedDestinationCalendars } from "@meetora/features/calendars/lib/getConnectedDestinationCalendars";
export { getConnectedDestinationCalendarsAndEnsureDefaultsInDb } from "@meetora/features/calendars/lib/getConnectedDestinationCalendars";
export type { CityTimezones } from "@meetora/features/cityTimezones/cityTimezonesHandler";
export { cityTimezonesHandler } from "@meetora/features/cityTimezones/cityTimezonesHandler";
export { ENABLE_ASYNC_TASKER, MINUTES_TO_BOOK } from "@meetora/lib/constants";
export { TRPCError } from "@trpc/server";

export { getAllUserBookings };
export { getBookingInfo };
export { handleCancelBooking };

export { dynamicEvent } from "@meetora/features/eventtypes/lib/defaultEvents";
export { parseBookingLimit } from "@meetora/lib/intervalLimits/isBookingLimits";
export { parseRecurringEvent } from "@meetora/lib/isRecurringEvent";
export {
  bookingMetadataSchema,
  teamMetadataSchema,
  userMetadata,
} from "@meetora/prisma/zod-utils";

export { symmetricEncrypt, symmetricDecrypt };

export { getTranslation };

export { validateCustomEventName } from "@meetora/features/eventtypes/lib/eventNaming";

export type TeamQuery = Prisma.TeamGetPayload<{
  select: {
    id: true;
    credentials: {
      select: typeof import("@meetora/prisma/selects/credential").credentialForCalendarServiceSelect;
    };
    name: true;
    logoUrl: true;
    members: {
      select: {
        role: true;
      };
    };
  };
}>;

export { credentialForCalendarServiceSelect };
export { paymentDataSelect };
export { confirmHandler as confirmBookingHandler } from "@meetora/trpc/server/routers/viewer/bookings/confirm.handler";
export { getBookingFieldsWithSystemFields };

export { checkAdminOrOwner } from "@meetora/features/auth/lib/checkAdminOrOwner";
export { sendLocationChangeEmailsAndSMS } from "@meetora/emails/email-manager";
export { verifyCodeUnAuthenticated } from "@meetora/features/auth/lib/verifyCodeUnAuthenticated";
export { sendEmailVerificationByCode } from "@meetora/features/auth/lib/verifyEmail";
export { getCalendarLinks } from "@meetora/features/bookings/lib/getCalendarLinks";
export { BookingReferenceRepository } from "@meetora/features/bookingReference/repositories/BookingReferenceRepository";
export { BookingAccessService } from "@meetora/features/bookings/services/BookingAccessService";
export { CredentialRepository } from "@meetora/features/credentials/repositories/CredentialRepository";
export type { OrgMembershipLookup } from "@meetora/features/di/modules/OrgMembershipLookup";
export type { OAuth2Tokens } from "@meetora/features/oauth/services/OAuthService";
export { OAuthService } from "@meetora/features/oauth/services/OAuthService";
export { generateSecret } from "@meetora/features/oauth/utils/generateSecret";
export { ProfileRepository } from "@meetora/features/profile/repositories/ProfileRepository";
export { SelectedCalendarRepository } from "@meetora/features/selectedCalendar/repositories/SelectedCalendarRepository";
export type { Tasker } from "@meetora/features/tasker/tasker";
export { getTasker } from "@meetora/features/tasker/tasker-factory";
export { buildCalEventFromBooking } from "@meetora/lib/buildCalEventFromBooking";
export { getVideoCallUrlFromCalEvent } from "@meetora/lib/CalEventParser";
export { verifyCodeChallenge } from "@meetora/lib/pkce";
export { encryptServiceAccountKey } from "@meetora/lib/server/serviceAccountKey";
export { validateUrlForSSRFSync } from "@meetora/lib/ssrfProtection";
export type { TraceContext } from "@meetora/lib/tracing";
export { distributedTracing } from "@meetora/lib/tracing/factory";
export {
  type BookingWithUserAndEventDetails,
  bookingWithUserAndEventDetailsSelect,
} from "@meetora/prisma/selects/booking";
export { checkEmailVerificationRequired } from "@meetora/trpc/server/routers/publicViewer/checkIfUserEmailVerificationRequired.handler";
export type { CredentialForCalendarService } from "@meetora/types/Credential";

// === Stubs for deleted EE features still imported by API v2 ===

// Round-robin reassignment removed (EE feature) — stubs for API v2
export async function roundRobinManualReassignment(_args: {
  bookingId: number;
  newUserId: number;
  orgId?: number | null;
  reassignReason?: string;
  reassignedById?: number;
  emailsEnabled?: boolean;
  platformClientParams?: unknown;
  actionSource?: string;
  reassignedByUuid?: string;
}): Promise<void> {
  // No-op in community edition
}

export async function roundRobinReassignment(_args: {
  bookingId: number;
  orgId?: number | null;
  emailsEnabled?: boolean;
  platformClientParams?: unknown;
  reassignedById?: number;
  actionSource?: string;
  reassignedByUuid?: string;
}): Promise<void> {
  // No-op in community edition
}

// createApiKeyHandler removed (EE feature) — stub for API v2
export async function createApiKeyHandler(_args: {
  ctx: { user: { id: number } };
  input: {
    note?: string | null;
    neverExpires?: boolean;
    expiresAt?: Date | null;
    teamId?: number;
  };
}): Promise<string> {
  throw new Error("API key creation is not available in community edition");
}

// getClientSecretFromPayment removed (EE feature) — stub for API v2
export function getClientSecretFromPayment(payment: { data: Record<string, unknown> }): string | null {
  const data = payment.data;
  if (data && typeof data === "object" && "client_secret" in data) {
    return data.client_secret as string;
  }
  return null;
}

// verifyCodeAuthenticated removed (EE feature) — stub for API v2
export async function verifyCodeAuthenticated(_args: {
  user: { id: number; email?: string; [key: string]: unknown };
  email: string;
  code: string;
}): Promise<boolean> {
  return false;
}

// createNewUsersConnectToOrgIfExists removed (EE feature) — stub for API v2
export async function createNewUsersConnectToOrgIfExists(_args: {
  invitations: { usernameOrEmail: string; role: string }[];
  creationSource?: string;
  teamId: number;
  isOrg: boolean;
  parentId: number | null;
  autoAcceptEmailDomain: string;
  orgConnectInfoByUsernameOrEmail: Record<string, { orgId: number; autoAccept: boolean }>;
  isPlatformManaged?: boolean;
  timeFormat?: number;
  weekStart?: string;
  timeZone?: string;
  language?: string;
}): Promise<{ id: number; email: string; username: string }[]> {
  throw new Error("Organization user creation is not available in community edition");
}

// sendVerificationCode removed (EE feature) — stub for API v2
export async function sendVerificationCode(_phoneNumber: string): Promise<void> {
  throw new Error("Phone verification is not available in community edition");
}

// verifyPhoneNumber removed (EE feature) — stub for API v2
export async function verifyPhoneNumber(
  _phoneNumber: string,
  _code: string,
  _userId: number,
  _teamId?: number
): Promise<boolean> {
  throw new Error("Phone verification is not available in community edition");
}
