import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { appsRouter } from "@meetora/trpc/server/routers/viewer/apps/_router";

export default createNextApiHandler(appsRouter);
