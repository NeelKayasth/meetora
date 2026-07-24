import { getServerSession } from "@meetora/features/auth/lib/getServerSession";
import { checkOnboardingRedirect } from "@meetora/features/auth/lib/onboardingUtils";
import { buildLegacyRequest } from "@lib/buildLegacyCtx";
import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { homepageJsonLd, JsonLd } from "~/home/meetora/structured-data";
import { HOME_DESCRIPTION, HOME_TITLE, SITE_NAME, SITE_ORIGIN } from "~/home/meetora/site";
import MeetoraLanding from "~/home/views/meetora-landing";

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  metadataBase: new URL(SITE_ORIGIN),
  alternates: { canonical: SITE_ORIGIN },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_ORIGIN,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const HomePage = async () => {
  const session = await getServerSession({ req: buildLegacyRequest(await headers(), await cookies()) });

  if (session?.user?.id) {
    const organizationId = session.user.profile?.organizationId ?? null;
    const onboardingPath = await checkOnboardingRedirect(session.user.id, {
      checkEmailVerification: true,
      organizationId,
    });
    if (onboardingPath) {
      redirect(onboardingPath);
    }
    redirect("/event-types");
  }

  return (
    <>
      <JsonLd data={homepageJsonLd()} />
      <MeetoraLanding />
    </>
  );
};

export default HomePage;
