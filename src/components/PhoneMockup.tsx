import Image from 'next/image';
import { asset } from '@/lib/asset';

// Screenshots are iPhone portrait captures (1179 x 2556), shown at half size.
const SCREEN_WIDTH = 590;
const SCREEN_HEIGHT = 1278;

export function PhoneMockup({
  src,
  alt,
  priority = false,
  className = '',
}: {
  /** Path under /public, e.g. /screens/home.png */
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      {/* Glow */}
      <div
        className="absolute inset-4 rounded-[3rem] blur-3xl"
        style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', opacity: 0.3 }}
      />
      {/* Frame */}
      <div
        className="relative rounded-[2.75rem] p-2.5 border shadow-2xl"
        style={{ background: '#050505', borderColor: '#2e2e2e' }}
      >
        <div className="relative overflow-hidden rounded-[2.25rem]">
          <Image
            src={asset(src)}
            alt={alt}
            width={SCREEN_WIDTH}
            height={SCREEN_HEIGHT}
            unoptimized
            priority={priority}
            sizes="(min-width: 1024px) 300px, 260px"
            className="block w-full h-auto"
          />
          {/* Dynamic Island */}
          <div aria-hidden className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[30%] h-[3.2%] rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}
