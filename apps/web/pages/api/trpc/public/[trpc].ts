import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { publicViewerRouter } from "@meetora/trpc/server/routers/publicViewer/_router";

export default createNextApiHandler(publicViewerRouter, true);
