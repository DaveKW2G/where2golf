import Image from 'next/image'
import type { PortugalArtwork } from '@/lib/portugal-course-summary'

export default function PortugalSearchCardArt({ artwork, fallback }: {
  artwork?: PortugalArtwork | null
  fallback?: string
}) {
  if (!artwork && !fallback) return null
  const crop = artwork?.crop
  return (
    <div className="relative aspect-[3.1] w-full overflow-hidden bg-emerald-50">
      {!artwork ? (
        <img src={fallback} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ) : crop ? (
        <Image
          src={artwork.url}
          alt=""
          width={artwork.width}
          height={artwork.height}
          sizes={crop.width === 280
            ? '(max-width: 639px) 1400px, 1920px'
            : '(max-width: 639px) 760px, 1080px'}
          className="absolute top-1/2 h-auto max-w-none"
          style={{
            width: `${100 * artwork.width / crop.width}%`,
            left: `${-100 * crop.x / crop.width}%`,
            transform: `translateY(${-100 * (crop.y + crop.height / 2) / artwork.height}%)`,
          }}
        />
      ) : (
        <Image src={artwork.url} alt="" fill sizes="(max-width: 639px) 100vw, 550px" className="object-cover object-[center_55%]" />
      )}
    </div>
  )
}
