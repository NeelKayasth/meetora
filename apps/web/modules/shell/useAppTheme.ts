"use client";

import getBrandColours from "@meetora/lib/getBrandColours";
import useTheme from "@meetora/lib/hooks/useTheme";
import useMeQuery from "@meetora/trpc/react/hooks/useMeQuery";
import { useCalcomTheme } from "@meetora/ui/styles";

export const useAppTheme = () => {
  const { data: user } = useMeQuery();
  const brandTheme = getBrandColours({
    lightVal: user?.brandColor,
    darkVal: user?.darkBrandColor,
  });
  useCalcomTheme(brandTheme);
  useTheme(user?.appTheme);
};
