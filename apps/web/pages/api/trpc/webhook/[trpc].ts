import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { webhookRouter } from "@meetora/trpc/server/routers/viewer/webhook/_router";

export default createNextApiHandler(webhookRouter);
