import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { oooRouter } from "@meetora/trpc/server/routers/viewer/ooo/_router";

export default createNextApiHandler(oooRouter);
