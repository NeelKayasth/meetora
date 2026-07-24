"use client";

import { useEmbedNonStylesConfig, useEmbedStyles, useIsEmbed } from "@meetora/embed-core/embed-iframe";
import useTheme from "@meetora/lib/hooks/useTheme";
import { Icon } from "@meetora/ui/components/icon";
import { EventTypeDescriptionLazy as EventTypeDescription } from "@meetora/web/modules/event-types/components";
import EmptyPage from "@meetora/web/modules/event-types/components/EmptyPage";
import classNames from "classnames";
import Link from "next/link";
import { Toaster } from "sonner";

import type { TeamPageProps } from "@server/lib/team/getServerSideProps";

export type PageProps = TeamPageProps;

export default function TeamPage({ team, eventTypes, safeBio, themeBasis }: PageProps) {
  useTheme(team.theme);
  const isEmbed = useIsEmbed();
  const eventTypeListItemEmbedStyles = useEmbedStyles("eventTypeListItem");
  const shouldAlignCentrallyInEmbed = useEmbedNonStylesConfig("align") !== "left";
  const shouldAlignCentrally = !isEmbed || shouldAlignCentrallyInEmbed;
  const isEventListEmpty = eventTypes.length === 0;
  const isBioEmpty = !team.bio || !team.bio.replace("<p><br></p>", "").length;

  return (
    <div className={classNames(shouldAlignCentrally ? "mx-auto" : "", isEmbed ? "max-w-3xl" : "")}>
      <main
        className={classNames(
          shouldAlignCentrally ? "mx-auto" : "",
          isEmbed ? "border-booker border-booker-width bg-default rounded-md" : "",
          "max-w-3xl px-4 py-12"
        )}>
        <div className="border-subtle bg-default text-default mb-8 overflow-hidden rounded-xl border">
          <div className="p-4">
            {team.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={team.logoUrl} alt={team.name} className="h-16 w-16 rounded-full object-cover" />
            ) : (
              <div className="bg-emphasis text-emphasis flex h-16 w-16 items-center justify-center rounded-full text-xl font-cal">
                {team.name.charAt(0)}
              </div>
            )}
            <h1 className="font-cal text-emphasis mb-1 mt-4 text-xl" data-testid="team-name">
              {team.name}
            </h1>
            {!isBioEmpty ? (
              <div
                className="text-default wrap-break-word text-sm [&_a]:text-blue-500 [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: safeBio }}
              />
            ) : null}
          </div>
        </div>

        <div
          className={classNames("rounded-md ", !isEventListEmpty && "border-subtle border")}
          data-testid="event-types">
          {eventTypes.map((type) => (
            <Link
              key={type.id}
              style={{ display: "flex", ...eventTypeListItemEmbedStyles }}
              prefetch={false}
              href={`/team/${themeBasis}/${type.slug}`}
              className="bg-default border-subtle dark:bg-cal-muted dark:hover:bg-subtle hover:bg-cal-muted group relative border-b transition first:rounded-t-md last:rounded-b-md last:border-b-0"
              data-testid="event-type-link">
              <Icon
                name="arrow-right"
                className="text-emphasis absolute right-4 top-4 h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div className="block w-full p-5">
                <div className="flex flex-wrap items-center">
                  <h2 className="text-default pr-2 text-sm font-semibold">{type.title}</h2>
                </div>
                <EventTypeDescription eventType={type} isPublic={true} shortenDescription />
              </div>
            </Link>
          ))}
        </div>

        {isEventListEmpty ? <EmptyPage name={team.name} /> : null}
      </main>
      <Toaster position="bottom-right" />
    </div>
  );
}
