"use client";

import type { AttributesQueryValue } from "@meetora/lib/raqb/types";

type SegmentProps = {
  teamId: number;
  queryValue?: AttributesQueryValue | null;
  onQueryValueChange?: (args: { queryValue: AttributesQueryValue }) => void;
  className?: string;
  filterMemberIds?: number[];
};

/** Attribute segments need routing forms, which this instance does not ship. */
export function Segment(_props: SegmentProps) {
  return null;
}
