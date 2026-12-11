import Image from 'next/image'
import type { PortugalArtwork } from '@/lib/portugal-course-summary'

export default function PortugalSearchCardArt({ artwork }: { artwork?: PortugalArtwork | null }) {
  const crop = artwork?.crop
  return (
    <div className="relative aspect-[3.1] w-full overflow-hidden bg-emerald-50">
      {!artwork ? (
        <svg aria-hidden="true" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="640" height="220" fill="#c6d9cd"/>
          <circle cx="495" cy="68" r="32" fill="#ecd49a"/>
          <path d="M0 123Q106 56 223 122T459 116Q573 72 640 99V220H0Z" fill="#77986c"/>
          <path d="M0 151Q109 97 257 153T540 128Q602 112 640 131V220H0Z" fill="#376b4a"/>
          <path d="M103 220q42-53 169-65 116-12 210 9-110 21-161 56Z" fill="#a5b873"/>
          <path d="M477 165v-38l26 7-26 8" stroke="#f8efd9" strokeWidth="3" fill="#b66447"/>
          <ellipse cx="474" cy="171" rx="54" ry="12" fill="#b2c88a"/>
        </svg>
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
