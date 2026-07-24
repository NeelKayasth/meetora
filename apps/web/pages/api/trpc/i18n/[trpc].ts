import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { i18nRouter } from "@meetora/trpc/server/routers/viewer/i18n/_router";

export default createNextApiHandler(i18nRouter, true, "i18n");
