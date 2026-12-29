// Photos from Unsplash (free licence), served by the app from public/fotos
export const PHOTOS = {
  sofa: 'sofa', // unsplash.com/photos/3kW8ERznSgM
  pool: 'pool', // unsplash.com/photos/jeXB6KMJENg
  phone: 'phone', // unsplash.com/photos/63uG-h39hjY
  terrace: 'terrace', // unsplash.com/photos/k1hCHacaUu0
  city: 'city', // unsplash.com/photos/M0x8Fg_JxXk
};

const WIDTHS = [800, 1280, 1920];
const url = (id: string, width: number) => `/fotos/${id}-${width}.webp`;

interface PhotoProps {
  id: string;
  alt?: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
}

/** Fills its parent. Without alt text the photo is decorative. */
export default function Photo({
  id,
  alt = '',
  sizes = '100vw',
  className = '',
  eager = false,
}: PhotoProps) {
  return (
    <img
      src={url(id, 1280)}
      srcSet={WIDTHS.map((width) => `${url(id, width)} ${width}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`photo h-full w-full object-cover ${className}`}
    />
  );
}
