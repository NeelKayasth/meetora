import EventManager from "@meetora/features/bookings/lib/EventManager";

export { getPublicEvent, type PublicEventType } from "@meetora/features/eventtypes/lib/getPublicEvent";

export { getBulkUserEventTypes, getBulkTeamEventTypes } from "@meetora/app-store/_utils/getBulkEventTypes";

export { createHandler as createEventType } from "@meetora/trpc/server/routers/viewer/eventTypes/heavy/create.handler";
export { updateHandler as updateEventType } from "@meetora/trpc/server/routers/viewer/eventTypes/heavy/update.handler";

export { listWithTeamHandler } from "@meetora/trpc/server/routers/viewer/eventTypes/listWithTeam.handler";

export type { TUpdateInputSchema as TUpdateEventTypeInputSchema } from "@meetora/trpc/server/routers/viewer/eventTypes/heavy/update.schema";
export type { EventTypesPublic } from "@meetora/features/eventtypes/lib/getEventTypesPublic";
export { getEventTypesPublic } from "@meetora/features/eventtypes/lib/getEventTypesPublic";
export { parseEventTypeColor } from "@meetora/lib/isEventTypeColor";

export {
  EventTypeMetaDataSchema,
  eventTypeBookingFields,
  eventTypeLocations,
} from "@meetora/prisma/zod-utils";

export type { EventTypeMetadata } from "@meetora/prisma/zod-utils";

export { validateCustomEventName } from "@meetora/features/eventtypes/lib/eventNaming";
export { EventManager };
export { getEventTypeById } from "@meetora/features/eventtypes/lib/getEventTypeById";
export { getEventTypesByViewer } from "@meetora/features/eventtypes/lib/getEventTypesByViewer";
export type { EventType } from "@meetora/features/eventtypes/lib/getEventTypeById";
export type { EventTypesByViewer } from "@meetora/features/eventtypes/lib/getEventTypesByViewer";
export type { UpdateEventTypeReturn } from "@meetora/trpc/server/routers/viewer/eventTypes/heavy/update.handler";
export { bulkUpdateEventsToDefaultLocation } from "@meetora/app-store/_utils/bulkUpdateEventsToDefaultLocation";
export { bulkUpdateTeamEventsToDefaultLocation } from "@meetora/app-store/_utils/bulkUpdateTeamEventsToDefaultLocation";
