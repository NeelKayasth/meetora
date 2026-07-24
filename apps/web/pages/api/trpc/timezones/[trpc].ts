import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { timezonesRouter } from "@meetora/trpc/server/routers/publicViewer/timezones/_router";

export default createNextApiHandler(timezonesRouter, true);
