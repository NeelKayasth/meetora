import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { loggedInViewerRouter } from "@meetora/trpc/server/routers/loggedInViewer/_router";

export default createNextApiHandler(loggedInViewerRouter);
