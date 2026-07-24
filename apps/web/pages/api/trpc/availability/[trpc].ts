import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { availabilityRouter } from "@meetora/trpc/server/routers/viewer/availability/_router";

export default createNextApiHandler(availabilityRouter);
