import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { eventTypesRouter } from "@meetora/trpc/server/routers/viewer/eventTypes/_router";

export default createNextApiHandler(eventTypesRouter);
