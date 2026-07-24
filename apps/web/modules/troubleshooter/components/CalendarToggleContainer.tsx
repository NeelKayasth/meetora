import { CalendarToggleContainerComponent } from "@meetora/features/troubleshooter/components/CalendarToggleContainerComponent";
import { trpc } from "@meetora/trpc/react";

export function CalendarToggleContainer() {
  const { data, isLoading } = trpc.viewer.calendars.connectedCalendars.useQuery();

  return (
    <CalendarToggleContainerComponent
      connectedCalendars={data?.connectedCalendars ?? []}
      isLoading={isLoading}
      manageCalendarsAction={{ href: "/settings/my-account/calendars" }}
      installCalendarAction={{ href: "/apps/categories/calendar" }}
    />
  );
}
