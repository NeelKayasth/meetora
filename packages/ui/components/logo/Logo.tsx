import { APP_NAME, LOGO, LOGO_DARK, LOGO_ICON, LOGO_ICON_DARK } from "@meetora/lib/constants";
import classNames from "@meetora/ui/classNames";

export function Logo({
  small,
  icon,
  inline = true,
  className,
  src,
}: {
  small?: boolean;
  icon?: boolean;
  inline?: boolean;
  className?: string;
  src?: string;
}) {
  const heightClass = small ? "h-6 w-auto" : "h-7 w-auto";
  const customSrc = src && src !== "/api/logo";

  return (
    <h3 className={classNames("logo", inline && "inline", className)}>
      <strong>
        {icon ? (
          customSrc ? (
            <img className="mx-auto w-8" alt={APP_NAME} title={APP_NAME} src={`${src}?type=icon`} />
          ) : (
            <>
              <img className="mx-auto w-8 dark:hidden" alt={APP_NAME} title={APP_NAME} src={LOGO_ICON} />
              <img
                className="mx-auto hidden w-8 dark:block"
                alt={APP_NAME}
                title={APP_NAME}
                src={LOGO_ICON_DARK}
              />
            </>
          )
        ) : customSrc ? (
          <img className={heightClass} alt={APP_NAME} title={APP_NAME} src={src} />
        ) : (
          <>
            <img className={classNames(heightClass, "dark:hidden")} alt={APP_NAME} title={APP_NAME} src={LOGO} />
            <img
              className={classNames(heightClass, "hidden dark:inline")}
              alt={APP_NAME}
              title={APP_NAME}
              src={LOGO_DARK}
            />
          </>
        )}
      </strong>
    </h3>
  );
}
