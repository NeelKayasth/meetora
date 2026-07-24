import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { featureFlagRouter } from "@meetora/trpc/server/routers/features/_router";

export default createNextApiHandler(featureFlagRouter, true, "features");
