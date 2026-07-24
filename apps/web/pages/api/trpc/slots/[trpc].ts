import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { slotsRouter } from "@meetora/trpc/server/routers/viewer/slots/_router";

export default createNextApiHandler(slotsRouter);
