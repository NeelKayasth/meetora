import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { meRouter } from "@meetora/trpc/server/routers/viewer/me/_router";

export default createNextApiHandler(meRouter);
