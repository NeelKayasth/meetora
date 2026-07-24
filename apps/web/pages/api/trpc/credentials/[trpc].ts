import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { credentialsRouter } from "@meetora/trpc/server/routers/viewer/credentials/_router";

export default createNextApiHandler(credentialsRouter);
