import { resolveSvgFill, type ThemedSvgProps } from "./shared";

export function ZeroLogo({
  mode,
  light,
  dark,
  title,
  fill,
  ...props
}: ThemedSvgProps) {
  const resolvedFill = resolveSvgFill({ mode, light, dark, fill });
  const ariaLabel = props["aria-label"] ?? title;
  const ariaHidden = props["aria-hidden"] ?? (ariaLabel ? undefined : true);

  return (
    <svg
      width="42"
      height="64"
      viewBox="0 0 42 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      focusable="false"
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        d="M1.80258 50.1029C0.540773 44.9829 0 39.3143 0 32.5486C0 25.6 0.630901 19.2 1.80258 13.8057C4.32618 2.37714 7.66094 0 21 0C34.3391 0 37.6738 2.37714 40.1974 13.8971C41.3691 19.2914 42 25.6914 42 32.0914C42 38.9486 41.3691 44.8914 40.1974 50.1943C37.5837 61.7143 34.3391 64 21 64C7.75107 64 4.41631 61.6229 1.80258 50.1029ZM10.2747 47.2686C11.7167 54.4914 13.5193 55.8629 21 55.8629C28.3906 55.8629 30.1931 54.4 31.7253 47.0857C32.6266 42.88 33.0773 37.8514 33.0773 32.1829C33.0773 26.6971 32.6266 21.3943 31.7253 16.9143C30.1931 9.6 28.3906 8.13715 21 8.13715C13.6094 8.13715 11.8069 9.6 10.2747 16.9143C9.37339 21.3943 8.92275 26.6057 8.92275 32C8.92275 37.6686 9.37339 42.9714 10.2747 47.2686ZM21 39.68C16.8541 39.68 16.2232 38.0343 16.2232 32.3657C16.2232 26.3314 17.0343 25.0514 21 25.0514C25.1459 25.0514 25.7768 26.6971 25.7768 32.3657C25.7768 38.0343 25.1459 39.68 21 39.68Z"
        fill={resolvedFill}
      />
    </svg>
  );
}
