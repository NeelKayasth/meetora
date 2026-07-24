import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { oAuthRouter } from "@meetora/trpc/server/routers/viewer/oAuth/_router";

export default createNextApiHandler(oAuthRouter);
