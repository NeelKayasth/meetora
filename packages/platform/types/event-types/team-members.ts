export type TeamMemberDto = {
  id: number;
  name: string | null;
  email: string;
};

export type FindTeamMembersMatchingAttributeOutputDto = {
  result: TeamMemberDto[] | null;
};
