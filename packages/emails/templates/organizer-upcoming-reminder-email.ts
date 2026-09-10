import { EMAIL_FROM_NAME } from "@meetora/lib/constants";
import { getReplyToHeader } from "@meetora/lib/getReplyToHeader";
import renderEmail from "../src/renderEmail";
import OrganizerScheduledEmail from "./organizer-scheduled-email";

export default class OrganizerUpcomingReminderEmail extends OrganizerScheduledEmail {
  constructor(input: ConstructorParameters<typeof OrganizerScheduledEmail>[0]) {
    super(input);
    this.name = "SEND_BOOKING_REMINDER";
  }

  protected async getNodeMailerPayload(): Promise<Record<string, unknown>> {
    const toAddresses = [this.teamMember?.email || this.calEvent.organizer.email];

    return {
      from: `${EMAIL_FROM_NAME} <${this.getMailerOptions().from}>`,
      to: toAddresses.join(","),
      ...getReplyToHeader(
        this.calEvent,
        this.calEvent.attendees.map(({ email }) => email),
        true
      ),
      subject: this.t("event_reminder_subject", {
        title: this.calEvent.title,
      }),
      html: await renderEmail("OrganizerScheduledEmail", {
        calEvent: this.calEvent,
        attendee: this.attendee || this.calEvent.organizer,
        teamMember: this.teamMember,
        title: "event_reminder",
        subtitle: this.t("event_reminder_subtitle"),
      }),
      text: this.getTextBody("event_reminder", "event_reminder_subtitle"),
    };
  }
}
