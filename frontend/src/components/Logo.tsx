interface LogoProps {
  size?: number;
  className?: string;
}

export default function Logo({ size = 34, className = '' }: LogoProps) {
  return (
    <img
      src="/logo-icon.png"
      alt=""
      className={`flex-shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
