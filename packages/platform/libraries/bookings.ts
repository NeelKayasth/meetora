export { getBookingAttendeesService } from "@meetora/features/bookings/di/BookingAttendeesService.container";
export { BookingEmailSmsHandler } from "@meetora/features/bookings/lib/BookingEmailSmsHandler";
export { CheckBookingLimitsService } from "@meetora/features/bookings/lib/checkBookingLimits";
export type { RegularBookingCreateResult } from "@meetora/features/bookings/lib/dto/types";
export { LuckyUserService } from "@meetora/features/bookings/lib/getLuckyUser";
export { BookingCancelService } from "@meetora/features/bookings/lib/handleCancelBooking";
export { CheckBookingAndDurationLimitsService } from "@meetora/features/bookings/lib/handleNewBooking/checkBookingAndDurationLimits";
export { BookingEventHandlerService } from "@meetora/features/bookings/lib/onBookingEvents/BookingEventHandlerService";
export { RecurringBookingService } from "@meetora/features/bookings/lib/service/RecurringBookingService";
export { RegularBookingService } from "@meetora/features/bookings/lib/service/RegularBookingService";
export { BookingEmailAndSmsSyncTasker } from "@meetora/features/bookings/lib/tasker/BookingEmailAndSmsSyncTasker";
export { BookingEmailAndSmsTasker } from "@meetora/features/bookings/lib/tasker/BookingEmailAndSmsTasker";
export { BookingEmailAndSmsTaskService } from "@meetora/features/bookings/lib/tasker/BookingEmailAndSmsTaskService";
export { BookingEmailAndSmsTriggerDevTasker } from "@meetora/features/bookings/lib/tasker/BookingEmailAndSmsTriggerTasker";
export { BookingAttendeesRemoveService } from "@meetora/features/bookings/services/BookingAttendeesRemoveService";
export { BookingAttendeesService } from "@meetora/features/bookings/services/BookingAttendeesService";
export { getWebhookProducer } from "@meetora/features/di/webhooks/containers/webhook";
export { PrismaOrgMembershipRepository } from "@meetora/features/membership/repositories/PrismaOrgMembershipRepository";
export type { IWebhookProducerService } from "@meetora/features/webhooks/lib/interface/WebhookProducerService";
export {
  type BookingWithUserAndEventDetails,
  bookingWithUserAndEventDetailsSelect,
} from "@meetora/prisma/selects/booking";
export { addGuestsHandler } from "@meetora/trpc/server/routers/viewer/bookings/addGuests.handler";

// Booking audit was removed during EE cleanup — makeUserActor stub for API v2
export function makeUserActor(_uuid: string): { type: string; actorId: string } {
  return { type: "user", actorId: _uuid };
}
