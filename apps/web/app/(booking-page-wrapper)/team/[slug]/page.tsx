import { WEBAPP_URL } from "@meetora/lib/constants";
import { loadTranslations } from "@meetora/i18n/server";
import { buildLegacyCtx, decodeParams } from "@lib/buildLegacyCtx";
import { getServerSideProps } from "@server/lib/team/getServerSideProps";
import type { TeamPageProps } from "@server/lib/team/getServerSideProps";
import type { PageProps } from "app/_types";
import { generateMeetingMetadata } from "app/_utils";
import { CustomI18nProvider } from "app/CustomI18nProvider";
import { withAppDirSsr } from "app/WithAppDirSsr";
import type { GetServerSideProps } from "next";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import type { PageProps as UserTypePageProps } from "~/users/views/users-type-public-view";
import UserTypePage from "~/users/views/users-type-public-view";
import LegacyPage from "~/team/views/team-public-view";

type TeamSlugPageProps = TeamPageProps | UserTypePageProps;

const getData = withAppDirSsr<TeamSlugPageProps>(
  getServerSideProps as GetServerSideProps<TeamSlugPageProps>
);

const isTeamProfile = (props: TeamSlugPageProps): props is TeamPageProps =>
  "pageType" in props && props.pageType === "team-profile";

export const generateMetadata = async ({ params, searchParams }: PageProps): Promise<Metadata> => {
  const props = await getData(
    buildLegacyCtx(await headers(), await cookies(), await params, await searchParams)
  );

  if (isTeamProfile(props)) {
    const { team, markdownStrippedBio } = props;
    const meeting = {
      title: markdownStrippedBio,
      profile: { name: team.name, image: team.logoUrl },
      users: [{ username: team.slug, name: team.name }],
    };
    return generateMeetingMetadata(
      meeting,
      () => team.name,
      () => markdownStrippedBio,
      team.hideBranding,
      WEBAPP_URL,
      `/team/${decodeParams(await params).slug}`
    );
  }

  const { eventData, isSEOIndexable = true, isBrandingHidden } = props;
  const profileName = eventData?.profile?.name ?? "";
  const title = eventData?.title ?? "";
  const meeting = {
    title,
    profile: { name: profileName, image: eventData?.profile.image },
    users:
      eventData?.subsetOfUsers.map((user) => ({
        name: `${user.name}`,
        username: `${user.username}`,
      })) || [],
  };
  const decodedParams = decodeParams(await params);
  const metadata = await generateMeetingMetadata(
    meeting,
    (t) => `${title} | ${profileName}`,
    (t) => title,
    isBrandingHidden,
    WEBAPP_URL,
    `/team/${decodedParams.slug}`
  );

  return {
    ...metadata,
    robots: {
      follow: !(eventData?.hidden || !isSEOIndexable),
      index: !(eventData?.hidden || !isSEOIndexable),
    },
  };
};

export default async function ServerPage({ params, searchParams }: PageProps) {
  const props = await getData(
    buildLegacyCtx(await headers(), await cookies(), await params, await searchParams)
  );

  if (isTeamProfile(props)) {
    return <LegacyPage {...props} />;
  }

  const locale = props.eventData?.interfaceLanguage;
  if (locale) {
    const translations = await loadTranslations(locale, "common");
    return (
      <CustomI18nProvider translations={translations} locale={locale} ns="common">
        <UserTypePage {...props} />
      </CustomI18nProvider>
    );
  }

  return <UserTypePage {...props} />;
}
