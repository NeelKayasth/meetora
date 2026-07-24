import {
  type UseTeamMembersWithSegmentProps,
  useProcessTeamMembersData,
} from "@meetora/atoms/event-types/hooks/useTeamMembersWithSegmentPlatform";

/** Returns team members without attribute-segment filtering. */
export const useTeamMembersWithSegment = ({
  initialTeamMembers,
  assignRRMembersUsingSegment: _assignRRMembersUsingSegment,
  value,
}: UseTeamMembersWithSegmentProps) => {
  const { teamMembers, localWeightsInitialValues } = useProcessTeamMembersData({
    initialTeamMembers,
    assignRRMembersUsingSegment: false,
    matchingTeamMembersWithResult: undefined,
    value,
  });

  return {
    teamMembers,
    localWeightsInitialValues,
    isPending: false,
  };
};
