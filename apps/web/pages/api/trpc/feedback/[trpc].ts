import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { feedbackRouter } from "@meetora/trpc/server/routers/viewer/feedback/_router";

export default createNextApiHandler(feedbackRouter);
