interface LogoProps {
  /** Height in pixels. The width follows the drawing. */
  size?: number;
  className?: string;
}

export default function Logo({ size = 24, className = '' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 512 410"
      aria-hidden="true"
      className={`w-auto flex-none ${className}`}
      style={{ height: size }}
    >
      <path
        fill="var(--logo-1)"
        d="M0 122a122 122 0 0 1 122-122h108a13 13 0 0 1 13 13v275a122 122 0 0 1-122 122H13a13 13 0 0 1-13-13z"
      />
      <path
        fill="var(--logo-2)"
        d="M269 122a122 122 0 0 1 122-122h108a13 13 0 0 1 13 13v275a122 122 0 0 1-122 122H282a13 13 0 0 1-13-13z"
      />
    </svg>
  );
}
