import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { authRouter } from "@meetora/trpc/server/routers/viewer/auth/_router";

export default createNextApiHandler(authRouter);
