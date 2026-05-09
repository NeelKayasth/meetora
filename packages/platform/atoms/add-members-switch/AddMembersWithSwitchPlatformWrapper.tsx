import type { AddMembersWithSwitchProps } from "@meetora/web/modules/event-types/components/AddMembersWithSwitch";
import { AddMembersWithSwitch } from "@meetora/web/modules/event-types/components/AddMembersWithSwitch";

export const AddMembersWithSwitchPlatformWrapper = ({ ...props }: AddMembersWithSwitchProps) => {
  return <AddMembersWithSwitch {...props} />;
};
