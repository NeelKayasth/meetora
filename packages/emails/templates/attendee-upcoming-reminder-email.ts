import type { CalendarEvent, Person } from "@meetora/types/Calendar";
import renderEmail from "../src/renderEmail";
import AttendeeScheduledEmail from "./attendee-scheduled-email";

export default class AttendeeUpcomingReminderEmail extends AttendeeScheduledEmail {
  constructor(calEvent: CalendarEvent, attendee: Person) {
    super(calEvent, attendee);
    this.name = "SEND_BOOKING_REMINDER";
  }

  protected async getNodeMailerPayload(): Promise<Record<string, unknown>> {
    const payload = await super.getNodeMailerPayload();
    return {
      ...payload,
      subject: this.t("event_reminder_subject", {
        title: this.calEvent.title,
      }),
    };
  }

  async getHtml(calEvent: CalendarEvent, attendee: Person) {
    return await renderEmail("AttendeeScheduledEmail", {
      calEvent,
      attendee,
      title: "event_reminder",
      subtitle: this.t("event_reminder_subtitle"),
    });
  }

  protected getTextBody(): string {
    return super.getTextBody("event_reminder", "event_reminder_subtitle");
  }
}
