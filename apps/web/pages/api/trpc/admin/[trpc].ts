import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { adminRouter } from "@meetora/trpc/server/routers/viewer/admin/_router";

export default createNextApiHandler(adminRouter);
