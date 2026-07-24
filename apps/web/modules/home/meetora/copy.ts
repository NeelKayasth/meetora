export type FaqItem = { q: string; a: string };
export type Audience = { who: string; use: string };

export const COPY = {
  tagline: "Booking pages and calendar sync on your own server.",
  oneLine: "People pick a free time from your link. The meeting lands in both calendars.",
  status: "In production at Webxela",
  audiences: [
    {
      who: "Consultants and freelancers",
      use: "A public page for paid or free calls, with Stripe or PayPal on the events that need it.",
    },
    {
      who: "Agencies",
      use: "Discovery and review calls on your own domain, embedded on the site clients already visit.",
    },
    {
      who: "Recruiters and interviewers",
      use: "Candidates pick a slot inside the hours you set, with buffers between interviews.",
    },
    {
      who: "Teams with data rules",
      use: "Booking records and invitee details stay in a database you run and can audit.",
    },
  ] satisfies Audience[],
  faqs: [
    {
      q: "Which calendars can it connect to?",
      a: "Google Calendar, Outlook Calendar, Apple Calendar, Zoho Calendar, Microsoft Exchange and any CalDAV server, plus read-only ICS feeds. Meetora checks them for conflicts and writes new bookings to the calendar you choose.",
    },
    {
      q: "Where is booking data stored?",
      a: "On this Webxela instance, in our PostgreSQL database. If you self-host, bookings sit in the Postgres you run. Meetora talks only to the calendar and video services you connect.",
    },
    {
      q: "Does it do team scheduling?",
      a: "Yes. Collective events put every host on the call. Round-robin sends each booking to one person. Guests still pick from one link.",
    },
    {
      q: "Can invitees pay when they book?",
      a: "Yes. The Stripe and PayPal apps can be turned on per event, so the booking completes after payment.",
    },
    {
      q: "How do booking emails work?",
      a: "Confirmations, reschedules and cancellations go to the guest and the host. Replies go to the host.",
    },
    {
      q: "Can we put booking on our own website?",
      a: "Yes. Any booking page can be embedded inline or opened as a pop-up from a button on your site.",
    },
    {
      q: "How do we get access?",
      a: "The hosted product is live at meetora.webxela.com. Sign in at /auth/login, create an account at /signup, or book a working session at /team/yatri-cloud. Email info@webxela.com if you need a hand.",
    },
    {
      q: "Who sets it up?",
      a: "On the Webxela instance, we already run Meetora. In a working session we go through a booking on your domain and look at how it would sit with your calendars. If you self-host, you run the MIT-licensed software on a server you control.",
    },
    {
      q: "How is it priced?",
      a: "No public price list is published. The software itself is MIT licensed and has no licence key. For the hosted Webxela instance, book a working session or email info@webxela.com.",
    },
  ] satisfies FaqItem[],
};
