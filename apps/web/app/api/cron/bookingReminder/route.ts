import process from "node:process";
import dayjs from "@meetora/dayjs";
import {
  sendOrganizerRequestReminderEmail,
  sendUpcomingBookingReminderEmails,
} from "@meetora/emails/email-manager";
import { getCalEventResponses } from "@meetora/features/bookings/lib/getCalEventResponses";
import { getTranslation } from "@meetora/i18n/server";
import { isPrismaObjOrUndefined } from "@meetora/lib/isPrismaObj";
import { parseRecurringEvent } from "@meetora/lib/isRecurringEvent";
import prisma, { bookingMinimalSelect } from "@meetora/prisma";
import type { Prisma } from "@meetora/prisma/client";
import { BookingStatus, ReminderType, SchedulingType } from "@meetora/prisma/enums";
import type { EventTypeMetadata } from "@meetora/prisma/zod-utils";
import type { CalendarEvent, Person } from "@meetora/types/Calendar";
import { defaultResponderForAppDir } from "app/api/defaultResponderForAppDir";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const UPCOMING_REMINDER_MINUTES = [24 * 60, 60];
const UPCOMING_WINDOW_MINUTES = 8;

const reminderBookingSelect = {
  ...bookingMinimalSelect,
  location: true,
  responses: true,
  uid: true,
  destinationCalendar: true,
  user: {
    select: {
      id: true,
      email: true,
      name: true,
      username: true,
      locale: true,
      timeZone: true,
      destinationCalendar: true,
      isPlatformManaged: true,
      platformOAuthClients: { select: { id: true, areEmailsEnabled: true } },
    },
  },
  eventType: {
    select: {
      recurringEvent: true,
      bookingFields: true,
      metadata: true,
      schedulingType: true,
      slug: true,
      team: {
        select: {
          id: true,
          name: true,
        },
      },
      hosts: {
        select: {
          isFixed: true,
          user: {
            select: {
              id: true,
              email: true,
              name: true,
              locale: true,
              timeZone: true,
            },
          },
        },
      },
    },
  },
} satisfies Prisma.BookingSelect;

type ReminderBooking = Prisma.BookingGetPayload<{ select: typeof reminderBookingSelect }>;

function isAuthorizedCron(request: NextRequest) {
  const apiKey = request.headers.get("authorization") || request.nextUrl.searchParams.get("apiKey");
  return [process.env.CRON_API_KEY, `Bearer ${process.env.CRON_API_KEY}`, `Bearer ${process.env.CRON_SECRET}`]
    .filter(Boolean)
    .includes(`${apiKey}`);
}

async function toPerson(user: {
  id?: number;
  email: string;
  name: string | null;
  timeZone: string;
  locale?: string | null;
}): Promise<Person> {
  const locale = user.locale ?? "en";
  return {
    id: user.id,
    name: user.name || user.email,
    email: user.email,
    timeZone: user.timeZone,
    language: {
      translate: await getTranslation(locale, "common"),
      locale,
    },
  };
}

async function handler(request: NextRequest) {
  if (!isAuthorizedCron(request)) {
    return NextResponse.json({ message: "Not authenticated" }, { status: 401 });
  }

  const pendingNotificationsSent = await sendPendingConfirmationReminders();
  const upcomingNotificationsSent = await sendUpcomingEventReminders();

  return NextResponse.json({
    notificationsSent: pendingNotificationsSent + upcomingNotificationsSent,
    pendingNotificationsSent,
    upcomingNotificationsSent,
  });
}

async function sendPendingConfirmationReminders() {
  const reminderIntervalMinutes = [48 * 60, 24 * 60, 3 * 60];
  let notificationsSent = 0;

  for (const interval of reminderIntervalMinutes) {
    const bookings = await prisma.booking.findMany({
      where: {
        status: BookingStatus.PENDING,
        createdAt: {
          lte: dayjs().add(-interval, "minutes").toDate(),
        },
        endTime: { gte: new Date() },
        OR: [
          {
            payment: { none: {} },
          },
          {
            payment: { some: {} },
            paid: true,
          },
        ],
      },
      select: reminderBookingSelect,
    });

    const bookingsToRemind = bookings.filter(areEmailsEnabledForBooking);
    const reminders = await prisma.reminderMail.findMany({
      where: {
        reminderType: ReminderType.PENDING_BOOKING_CONFIRMATION,
        referenceId: {
          in: bookingsToRemind.map((booking) => booking.id),
        },
        elapsedMinutes: {
          gte: interval,
        },
      },
    });

    for (const booking of bookingsToRemind.filter(
      (booking) => !reminders.some((reminder) => reminder.referenceId === booking.id)
    )) {
      const evt = await buildCalendarEvent(booking);
      if (!evt) continue;

      await sendOrganizerRequestReminderEmail(evt, booking.eventType?.metadata as EventTypeMetadata);
      await prisma.reminderMail.create({
        data: {
          referenceId: booking.id,
          reminderType: ReminderType.PENDING_BOOKING_CONFIRMATION,
          elapsedMinutes: interval,
        },
      });
      notificationsSent += 1;
    }
  }

  return notificationsSent;
}

async function sendUpcomingEventReminders() {
  let notificationsSent = 0;

  for (const interval of UPCOMING_REMINDER_MINUTES) {
    const windowStart = dayjs()
      .add(interval - UPCOMING_WINDOW_MINUTES, "minutes")
      .toDate();
    const windowEnd = dayjs()
      .add(interval + UPCOMING_WINDOW_MINUTES, "minutes")
      .toDate();

    const bookings = await prisma.booking.findMany({
      where: {
        status: BookingStatus.ACCEPTED,
        startTime: {
          gte: windowStart,
          lte: windowEnd,
        },
      },
      select: reminderBookingSelect,
    });

    const alreadySent = await prisma.reminderMail.findMany({
      where: {
        reminderType: ReminderType.UPCOMING_EVENT,
        elapsedMinutes: interval,
        referenceId: {
          in: bookings.map((booking) => booking.id),
        },
      },
      select: {
        referenceId: true,
      },
    });
    const alreadySentIds = new Set(alreadySent.map((reminder) => reminder.referenceId));

    for (const booking of bookings) {
      if (alreadySentIds.has(booking.id) || !areEmailsEnabledForBooking(booking)) continue;

      const evt = await buildCalendarEvent(booking);
      if (!evt) continue;

      await sendUpcomingBookingReminderEmails(evt, booking.eventType?.metadata as EventTypeMetadata);
      await prisma.reminderMail.create({
        data: {
          referenceId: booking.id,
          reminderType: ReminderType.UPCOMING_EVENT,
          elapsedMinutes: interval,
        },
      });
      notificationsSent += 1;
    }
  }

  return notificationsSent;
}

function areEmailsEnabledForBooking(booking: ReminderBooking) {
  if (!booking.user) return true;
  if (!booking.user.isPlatformManaged) return true;
  return Boolean(booking.user.platformOAuthClients?.[0]?.areEmailsEnabled);
}

async function buildCalendarEvent(booking: ReminderBooking): Promise<CalendarEvent | null> {
  const user = booking.user;
  const name = user?.name || user?.username;
  if (!user || !name || !user.timeZone) {
    console.error(`Booking ${booking.id} is missing required properties for booking reminder`, { user });
    return null;
  }

  const tOrganizer = await getTranslation(user.locale ?? "en", "common");
  const attendeesList = await Promise.all(
    booking.attendees.map(async (attendee) => ({
      name: attendee.name,
      email: attendee.email,
      timeZone: attendee.timeZone,
      language: {
        translate: await getTranslation(attendee.locale ?? "en", "common"),
        locale: attendee.locale ?? "en",
      },
    }))
  );

  const selectedDestinationCalendar = booking.destinationCalendar || user.destinationCalendar;
  const organizerEmail = booking.userPrimaryEmail ?? user.email;
  const teamMembers = await getReminderTeamMembers({
    hosts: booking.eventType?.hosts ?? [],
    schedulingType: booking.eventType?.schedulingType ?? null,
    organizerEmail,
    organizerUserId: user.id,
  });

  return {
    type: booking.eventType?.slug || booking.title,
    title: booking.title,
    description: booking.description || undefined,
    customInputs: isPrismaObjOrUndefined(booking.customInputs),
    ...getCalEventResponses({
      bookingFields: booking.eventType?.bookingFields ?? null,
      booking,
    }),
    location: booking.location ?? "",
    startTime: booking.startTime.toISOString(),
    endTime: booking.endTime.toISOString(),
    organizer: {
      id: user.id,
      email: organizerEmail,
      name,
      timeZone: user.timeZone,
      language: { translate: tOrganizer, locale: user.locale ?? "en" },
    },
    attendees: attendeesList,
    uid: booking.uid,
    recurringEvent: parseRecurringEvent(booking.eventType?.recurringEvent),
    destinationCalendar: selectedDestinationCalendar ? [selectedDestinationCalendar] : [],
    team: booking.eventType?.team
      ? {
          name: booking.eventType.team.name,
          members: teamMembers,
          id: booking.eventType.team.id,
        }
      : undefined,
  };
}

async function getReminderTeamMembers({
  hosts,
  schedulingType,
  organizerEmail,
  organizerUserId,
}: {
  hosts: NonNullable<ReminderBooking["eventType"]>["hosts"];
  schedulingType: SchedulingType | null;
  organizerEmail: string;
  organizerUserId: number;
}) {
  const relevantHosts =
    schedulingType === SchedulingType.COLLECTIVE
      ? hosts
      : hosts.filter((host) => host.isFixed || host.user.id === organizerUserId);

  return Promise.all(
    relevantHosts
      .filter((host) => host.user.email !== organizerEmail && host.user.id !== organizerUserId)
      .map((host) => toPerson(host.user))
  );
}

export const POST = defaultResponderForAppDir(handler);
export const GET = defaultResponderForAppDir(handler);
