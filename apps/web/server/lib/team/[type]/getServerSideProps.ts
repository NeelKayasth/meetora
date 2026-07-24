import { getServerSession } from "@meetora/features/auth/lib/getServerSession";
import { EventRepository } from "@meetora/features/eventtypes/repositories/EventRepository";
import { prisma } from "@meetora/prisma";
import type { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async (context) => {
  const session = await getServerSession({ req: context.req });
  const slugParam = context.params?.slug;
  const typeParam = context.params?.type;
  const slug = Array.isArray(slugParam) ? slugParam[0] : slugParam;
  const eventSlug = Array.isArray(typeParam) ? typeParam[0] : typeParam;

  if (!slug || !eventSlug) {
    return { notFound: true };
  }

  const team = await prisma.team.findFirst({
    where: { slug, parentId: null },
    select: { slug: true, hideBranding: true },
  });

  if (!team?.slug) {
    return { notFound: true };
  }

  const eventData = await EventRepository.getPublicEvent(
    {
      username: team.slug,
      eventSlug,
      isTeamEvent: true,
      org: null,
      fromRedirectOfNonOrgLink: context.query.orgRedirection === "true",
    },
    session?.user?.id
  );

  if (!eventData) {
    return { notFound: true };
  }

  return {
    props: {
      eventData,
      rescheduleUid: null,
      bookingUid: null,
      user: team.slug,
      slug: eventSlug,
      isBrandingHidden: team.hideBranding,
      isSEOIndexable: true,
      themeBasis: team.slug,
      orgBannerUrl: null,
    },
  };
};
