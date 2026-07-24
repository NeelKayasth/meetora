import { getEventTypesPublicForTeam } from "@meetora/features/eventtypes/lib/getEventTypesPublic";
import { DEFAULT_DARK_BRAND_COLOR, DEFAULT_LIGHT_BRAND_COLOR } from "@meetora/lib/constants";
import { markdownToSafeHTML } from "@meetora/lib/markdownToSafeHTML";
import { stripMarkdown } from "@meetora/lib/stripMarkdown";
import { prisma } from "@meetora/prisma";
import { getServerSideProps as getUserTypeServerSideProps } from "@server/lib/[user]/[type]/getServerSideProps";
import type { GetServerSideProps } from "next";

export type TeamPageProps = {
  pageType: "team-profile";
  team: {
    id: number;
    name: string;
    slug: string;
    bio: string | null;
    hideBranding: boolean;
    brandColor: string | null;
    darkBrandColor: string | null;
    theme: string | null;
    logoUrl: string | null;
  };
  eventTypes: Awaited<ReturnType<typeof getEventTypesPublicForTeam>>;
  markdownStrippedBio: string;
  safeBio: string;
  themeBasis: string;
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const slugParam = context.params?.slug;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
  if (!slug) {
    return { notFound: true };
  }

  const team = await prisma.team.findFirst({
    where: { slug, parentId: null },
    select: {
      id: true,
      name: true,
      slug: true,
      bio: true,
      hideBranding: true,
      brandColor: true,
      darkBrandColor: true,
      theme: true,
      logoUrl: true,
    },
  });

  // `/team/<slug>` is a team profile, but the admin username is also "team",
  // so `/team/15min` must still resolve as that user's personal event type.
  if (!team?.slug) {
    return getUserTypeServerSideProps({
      ...context,
      params: {
        ...context.params,
        user: "team",
        type: slug,
      },
    });
  }

  const eventTypes = await getEventTypesPublicForTeam(team.id);
  const bio = team.bio || "";

  return {
    props: {
      pageType: "team-profile" as const,
      team: {
        ...team,
        slug: team.slug,
        brandColor: team.brandColor ?? DEFAULT_LIGHT_BRAND_COLOR,
        darkBrandColor: team.darkBrandColor ?? DEFAULT_DARK_BRAND_COLOR,
      },
      eventTypes,
      markdownStrippedBio: stripMarkdown(bio),
      safeBio: markdownToSafeHTML(bio),
      themeBasis: team.slug,
    },
  };
};
