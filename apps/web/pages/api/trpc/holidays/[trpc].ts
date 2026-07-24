import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { holidaysRouter } from "@meetora/trpc/server/routers/viewer/holidays/_router";

export default createNextApiHandler(holidaysRouter);
