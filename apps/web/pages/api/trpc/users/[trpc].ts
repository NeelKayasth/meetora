import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { userAdminRouter } from "@meetora/trpc/server/routers/viewer/users/_router";

export default createNextApiHandler(userAdminRouter);
