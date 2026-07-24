import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { calVideoRouter } from "@meetora/trpc/server/routers/viewer/calVideo/_router";

export default createNextApiHandler(calVideoRouter);
