import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { travelSchedulesRouter } from "@meetora/trpc/server/routers/viewer/travelSchedules/_router";

export default createNextApiHandler(travelSchedulesRouter);
