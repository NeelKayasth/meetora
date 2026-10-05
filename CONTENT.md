# Meetora — facts for people and machines

Last updated: 17 November 2026. If a line is not here, do not invent it.

## Who

- **Product:** Meetora
- **Company:** Webxela
- **Site:** https://meetora.webxela.com
- **Company site:** https://www.webxela.com
- **Email:** info@webxela.com
- **Status line used on the product:** In production at Webxela
- **Founders / social profiles:** not published. Do not invent names, titles or sameAs URLs.
- **Prices:** not published. Do not invent a price list. The software is MIT licensed with no licence key. Hosted access is arranged through a working session or info@webxela.com.

## What it does

People pick a free time from a link. The meeting lands in both calendars.

Booking pages and calendar sync on your own server. Meetora is the hosted Webxela instance of that product. The software is MIT licensed; there is no licence key.

## Who it is for

- Consultants and freelancers — a public page for paid or free calls, with Stripe or PayPal on the events that need it.
- Agencies — discovery and review calls on your own domain, embedded on the site clients already visit.
- Recruiters and interviewers — candidates pick a slot inside the hours you set, with buffers between interviews.
- Teams with data rules — booking records and invitee details stay in a database you run and can audit.

## What it connects to

- Calendars: Google Calendar, Outlook Calendar, Apple Calendar, Zoho Calendar, Microsoft Exchange, CalDAV, read-only ICS feeds.
- Video: Google Meet, Zoom, Microsoft Teams, Webex, Jitsi, Daily video rooms.
- Payments: Stripe, PayPal (per event).
- Automation: Zapier, Make, n8n, HubSpot, webhooks.

## Team scheduling

Collective events put every host on the call. Round-robin sends each booking to one person. Guests still pick from one link.

## Data

On the Webxela instance, bookings sit in our PostgreSQL database. If you self-host, bookings sit in the Postgres you run. Meetora talks only to the calendar and video services you connect.

Confirmations, reschedules and cancellations go to the guest and the host. Replies go to the host.

Any booking page can be embedded inline or opened as a pop-up.

## How you get it

- **Hosted by Webxela:** live at https://meetora.webxela.com. Book a working session, then sign in. Webxela already runs this instance.
- **Run it yourself:** MIT license, no licence key. Bookings sit in the Postgres you run.

## Public pages

| URL | Role |
| --- | --- |
| https://meetora.webxela.com/ | Product homepage |
| https://meetora.webxela.com/get | How to get Meetora (hosted or self-host) |
| https://meetora.webxela.com/compare | Meetora next to typical booking SaaS and Google Appointment Schedule |
| https://meetora.webxela.com/privacy | Privacy notice |
| https://meetora.webxela.com/signup | Create an account |
| https://meetora.webxela.com/auth/login | Sign in |
| https://meetora.webxela.com/team/yatri-cloud | Public team booking (working session) |
| https://meetora.webxela.com/llms.txt | Short machine summary |
| https://meetora.webxela.com/llms-full.txt | Full machine summary |

Logged-in app routes (`/event-types`, `/bookings`, `/settings`, `/availability`) are not for search.

## Privacy

- Notice: https://meetora.webxela.com/privacy
- Notice version: 2026-11-17
- Grievance contact: info@webxela.com
- Law this hosted instance is written for: India DPDP Act 2023 and DPDP Rules 2025, plus GDPR basics for EU visitors
- No founders, testimonials, or paid ads are published on the homepage
