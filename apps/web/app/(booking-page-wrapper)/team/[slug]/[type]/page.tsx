import { WEBAPP_URL } from "@meetora/lib/constants";
import { loadTranslations } from "@meetora/i18n/server";
import { buildLegacyCtx, decodeParams } from "@lib/buildLegacyCtx";
import { getServerSideProps } from "@server/lib/team/[type]/getServerSideProps";
import type { PageProps } from "app/_types";
import { generateMeetingMetadata } from "app/_utils";
import { CustomI18nProvider } from "app/CustomI18nProvider";
import { withAppDirSsr } from "app/WithAppDirSsr";
import type { GetServerSideProps } from "next";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import type { PageProps as LegacyPageProps } from "~/users/views/users-type-public-view";
import LegacyPage from "~/users/views/users-type-public-view";

const getData = withAppDirSsr<LegacyPageProps>(getServerSideProps as GetServerSideProps<LegacyPageProps>);

export const generateMetadata = async ({ params, searchParams }: PageProps): Promise<Metadata> => {
  const props = await getData(
    buildLegacyCtx(await headers(), await cookies(), await params, await searchParams)
  );
  const { eventData, isSEOIndexable = true } = props;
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
    props.isBrandingHidden,
    WEBAPP_URL,
    `/team/${decodedParams.slug}/${decodedParams.type}`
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
  const locale = props.eventData?.interfaceLanguage;
  if (locale) {
    const translations = await loadTranslations(locale, "common");
    return (
      <CustomI18nProvider translations={translations} locale={locale} ns="common">
        <LegacyPage {...props} />
      </CustomI18nProvider>
    );
  }
  return <LegacyPage {...props} />;
}
