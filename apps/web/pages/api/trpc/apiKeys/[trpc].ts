import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { apiKeysRouter } from "@meetora/trpc/server/routers/viewer/apiKeys/_router";

export default createNextApiHandler(apiKeysRouter);