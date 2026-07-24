import type { EventRecurringTabProps } from "@meetora/features/eventtypes/components/tabs/recurring/EventRecurringTab";
import { EventRecurringTab } from "@meetora/features/eventtypes/components/tabs/recurring/EventRecurringTab";

const EventRecurringWebWrapper = (props: EventRecurringTabProps) => {
  return <EventRecurringTab {...props} />;
};

export default EventRecurringWebWrapper;
