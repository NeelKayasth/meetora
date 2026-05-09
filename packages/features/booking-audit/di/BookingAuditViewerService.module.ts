import { BookingAuditViewerService } from "@meetora/features/booking-audit/lib/service/BookingAuditViewerService";
import { BOOKING_AUDIT_DI_TOKENS } from "@meetora/features/booking-audit/di/tokens";
import { moduleLoader as bookingAuditRepositoryModuleLoader } from "@meetora/features/booking-audit/di/BookingAuditRepository.module";
import { moduleLoader as userRepositoryModuleLoader } from "@meetora/features/di/modules/User";
import { moduleLoader as bookingRepositoryModuleLoader } from "@meetora/features/di/modules/Booking";
import { moduleLoader as attendeeRepositoryModuleLoader } from "@meetora/features/bookings/di/Attendee.module";
import { moduleLoader as membershipRepositoryModuleLoader } from "@meetora/features/users/di/MembershipRepository.module";
import { moduleLoader as loggerModuleLoader } from "@meetora/features/di/shared/services/logger.service";
import { moduleLoader as credentialRepositoryModuleLoader } from "@meetora/features/credentials/di/CredentialRepository.module";

import { createModule, bindModuleToClassOnToken } from "../../di/di";

export const bookingAuditViewerServiceModule = createModule();
const token = BOOKING_AUDIT_DI_TOKENS.BOOKING_AUDIT_VIEWER_SERVICE;
const moduleToken = BOOKING_AUDIT_DI_TOKENS.BOOKING_AUDIT_VIEWER_SERVICE_MODULE;

export { BookingAuditViewerService };

const loadModule = bindModuleToClassOnToken({
  module: bookingAuditViewerServiceModule,
  moduleToken,
  token,
  classs: BookingAuditViewerService,
  depsMap: {
    bookingAuditRepository: bookingAuditRepositoryModuleLoader,
    userRepository: userRepositoryModuleLoader,
    bookingRepository: bookingRepositoryModuleLoader,
    membershipRepository: membershipRepositoryModuleLoader,
    attendeeRepository: attendeeRepositoryModuleLoader,
    log: loggerModuleLoader,
    credentialRepository: credentialRepositoryModuleLoader,
  },
});

export const moduleLoader = {
  token,
  loadModule,
};
