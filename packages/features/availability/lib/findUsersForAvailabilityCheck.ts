import { enrichUserWithDelegationCredentialsIncludeServiceAccountKey } from "@meetora/app-store/delegationCredential";
import { withSelectedCalendars } from "@meetora/lib/server/withSelectedCalendars";
import { availabilityUserSelect } from "@meetora/prisma";
import { prisma } from "@meetora/prisma";
import type { Prisma } from "@meetora/prisma/client";
import { credentialForCalendarServiceSelect } from "@meetora/prisma/selects/credential";

export async function findUsersForAvailabilityCheck({ where }: { where: Prisma.UserWhereInput }) {
  const user = await prisma.user.findFirst({
    where,
    select: {
      ...availabilityUserSelect,
      selectedCalendars: true,
      credentials: {
        select: credentialForCalendarServiceSelect,
      },
    },
  });

  if (!user) {
    return null;
  }

  return await enrichUserWithDelegationCredentialsIncludeServiceAccountKey({
    user: withSelectedCalendars(user),
  });
}
