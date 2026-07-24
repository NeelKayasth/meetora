import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { googleWorkspaceRouter } from "@meetora/trpc/server/routers/viewer/googleWorkspace/_router";

export default createNextApiHandler(googleWorkspaceRouter);
