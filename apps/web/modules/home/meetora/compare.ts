/** Feature compare for the public /compare page. Meetora cells are from CONTENT.md. Other columns are the usual product, not a priced quote. */

export const COMPARE_TITLE = "Meetora compared with hosted booking tools";
export const COMPARE_DESCRIPTION =
  "Where Meetora differs from a typical booking SaaS and from Google Appointment Schedule: your calendars, team scheduling, and the option to run it on a server you control.";

export const COMPARE_COLUMNS = [
  "Meetora hosted",
  "Meetora self-host",
  "Typical booking SaaS",
  "Google Appointment Schedule",
] as const;

export const COMPARE_ROWS: { label: string; values: [string, string, string, string] }[] = [
  {
    label: "Public booking page",
    values: ["Yes", "Yes", "Yes", "Yes"],
  },
  {
    label: "Meeting written to connected calendars",
    values: ["Yes", "Yes", "Usually", "Google Calendar"],
  },
  {
    label: "Collective and round-robin teams",
    values: ["Yes", "Yes", "Often a paid add-on", "Not the product"],
  },
  {
    label: "Embed on your site",
    values: ["Yes", "Yes", "Usually", "Limited"],
  },
  {
    label: "Stripe or PayPal on an event",
    values: ["Yes", "Yes", "Usually paid plans", "No"],
  },
  {
    label: "Calendars you connect",
    values: [
      "Google, Outlook, Apple, Zoho, CalDAV, ICS",
      "Google, Outlook, Apple, Zoho, CalDAV, ICS",
      "Varies by plan",
      "Google Calendar",
    ],
  },
  {
    label: "Video you connect",
    values: ["Meet, Zoom, Teams, Webex, Jitsi, Daily", "Same", "Varies by plan", "Google Meet"],
  },
  {
    label: "Where booking records sit",
    values: ["Webxela Postgres", "Your Postgres", "Their cloud", "Google"],
  },
  {
    label: "Software licence",
    values: ["MIT, hosted by Webxela", "MIT, no licence key", "Proprietary SaaS", "Google account"],
  },
  {
    label: "Published price list",
    values: ["Not published", "No licence key", "Yes, per product", "Google Workspace"],
  },
];
