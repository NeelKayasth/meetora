import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { deploymentSetupRouter } from "@meetora/trpc/server/routers/viewer/deploymentSetup/_router";

export default createNextApiHandler(deploymentSetupRouter);
