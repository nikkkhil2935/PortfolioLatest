export function BrandLogo({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 44 44"
      width={size}
      height={size}
      fill="none"
      className={className ? `brand-logo-svg ${className}` : "brand-logo-svg"}
      aria-hidden="true"
    >
      <path
        className="brand-logo-stroke"
        d="M8 36V9.5L22.5 34.5V9.5H31.5C35.2 9.5 37.5 11.7 37.5 15.25C37.5 18.8 35.2 21 31.5 21H22.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        className="brand-logo-dot"
        cx="35"
        cy="33.5"
        r="2.6"
        fill="#00b987"
      />
    </svg>
  );
}
