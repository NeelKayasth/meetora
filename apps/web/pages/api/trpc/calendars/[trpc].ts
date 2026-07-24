import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { calendarsRouter } from "@meetora/trpc/server/routers/viewer/calendars/_router";

export default createNextApiHandler(calendarsRouter);
