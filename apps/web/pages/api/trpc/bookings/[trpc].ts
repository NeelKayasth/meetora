import { createNextApiHandler } from "@meetora/trpc/server/createNextApiHandler";
import { bookingsRouter } from "@meetora/trpc/server/routers/viewer/bookings/_router";

export default createNextApiHandler(bookingsRouter);
