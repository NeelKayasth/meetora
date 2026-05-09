import useGetBrandingColours from "@meetora/lib/getBrandColours";
import useTheme from "@meetora/lib/hooks/useTheme";
import { useCalcomTheme } from "@meetora/ui/styles";

export const useBrandColors = ({
  brandColor,
  darkBrandColor,
  theme,
}: {
  brandColor?: string;
  darkBrandColor?: string;
  theme?: string | null;
}) => {
  const brandTheme = useGetBrandingColours({
    lightVal: brandColor,
    darkVal: darkBrandColor,
  });

  useCalcomTheme(brandTheme);
  useTheme(theme);
};
