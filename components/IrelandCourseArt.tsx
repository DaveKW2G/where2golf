import { irelandVerifiedVisitorProfile } from "@/lib/ireland-visitor-profiles";
import Image from "next/image";

const courseIllustrations: Record<number, { src: string; alt: string; position: string }> = {
  99: { src: "/course-art/ireland-doonbeg-v1.webp", alt: "Illustration of Doonbeg’s links with dunes and a sweeping Atlantic beach", position: "center 48%" },
  103: { src: "/course-art/ireland-old-head-v1.webp", alt: "Illustration of Old Head Golf Links with its cliffs and lighthouse", position: "center 35%" },
  104: { src: "/course-art/ireland-fota-18th-green-v1.webp", alt: "Illustration of Fota Island’s 18th green across the pond, with a yellow flag backed by mature trees", position: "center 66%" },
  112: { src: "/course-art/ireland-rcd-v2.webp", alt: "Illustration of Royal County Down’s Championship links with gorse-covered dunes and the Mourne Mountains", position: "center 42%" },
  201: { src: "/course-art/ireland-rosslare-old-v1.webp", alt: "Illustration of Rosslare’s Old Course with marram dunes and a sweeping beach", position: "center 48%" },
  204: { src: "/course-art/ireland-waterville-v1.webp", alt: "Illustration of Waterville Golf Links between Atlantic surf and a tidal inlet", position: "center 45%" },
  199: { src: "/course-art/ireland-dingle-v1.webp", alt: "Illustration of Dingle Golf Links at Ceann Sibéal with dunes and the hills of the Dingle Peninsula", position: "center 44%" },
  192: { src: "/course-art/ireland-rosapenna-sandy-hills-v1.webp", alt: "Illustration of Rosapenna’s Sandy Hills Links with a fairway between steep dunes", position: "center 47%" },
  95: { src: "/course-art/ireland-ballybunion-old-v1.webp", alt: "Illustration of Ballybunion’s Old Course with links dunes looking across the Shannon Estuary", position: "center 45%" },
  190: { src: "/course-art/ireland-rosapenna-old-tom-morris-v1.webp", alt: "Illustration of Rosapenna’s Old Tom Morris Links with a low coastal fairway and bay", position: "center 45%" },
  191: { src: "/course-art/ireland-rosapenna-st-patricks-v1.webp", alt: "Illustration of Rosapenna’s St Patrick’s Links with an open fairway, sandy hollows and Atlantic views", position: "center 46%" },
  202: { src: "/course-art/ireland-bundoran-v1.webp", alt: "Illustration of Bundoran’s links with a green on its rocky Atlantic headland", position: "center 46%" },
  206: { src: "/course-art/ireland-donegal-murvagh-v1.webp", alt: "Illustration of Donegal Golf Club at Murvagh with rounded dunes and a wide links fairway", position: "center 43%" },
  205: { src: "/course-art/ireland-strandhill-v1.webp", alt: "Illustration of Strandhill Golf Club with Knocknarea and its summit cairn beyond the links", position: "center 36%" },
};

function resolvedIllustration(id:number) {
  const art=irelandVerifiedVisitorProfile(id)?.artwork;
  return art ? {src:art.url,alt:art.alt,position:art.position} : courseIllustrations[id];
}
export function hasIrelandCourseIllustration(id:number) { return Boolean(resolvedIllustration(id)); }

function Tree({ x, y, height, color }: { x: number; y: number; height: number; color: string }) {
  return <g transform={`translate(${x} ${y}) scale(${height / 60})`}>
    <path d="M-2 2v-35h4V2z" fill="#534d36" />
    <path d="M0-62c-13 0-19 10-17 18-9 10-3 21 7 22 4 6 19 6 22-2 11-2 13-13 5-20 1-10-7-18-17-18Z" fill={color}/>
  </g>;
}

export default function IrelandCourseArt({ id, type, large = false, fill = false }: { id: number; type?: string | null; large?: boolean; fill?: boolean }) {
  const frame = `relative w-full overflow-hidden bg-emerald-50 ${fill ? "h-full" : large ? "aspect-[2.4] sm:aspect-[3.1]" : "aspect-[3.1]"}`;
  const illustration = resolvedIllustration(id);
  if (illustration) {
    return <div className={frame}>
      <Image src={illustration.src} alt={illustration.alt} fill
        sizes={fill ? "(max-width: 1280px) 100vw, 1280px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"}
        loading={fill ? "eager" : "lazy"} className="object-cover" style={{ objectPosition: illustration.position }} />
    </div>;
  }
  const headland = Boolean(type?.toLowerCase().includes("links"));
  const heath = type?.toLowerCase() === "heathland";
  const harbour = [108, 104, 149, 182, 157].includes(id);
  const variation = id % 23;
  const trees = heath ? [28, 90, 510, 572, 620] : [21, 54, 98, 134, 497, 528, 573, 612];
  const sky = headland ? "#b6dce2" : heath ? "#e5ded2" : "#c2dae0";
  return <div className={frame}>
    <svg aria-hidden="true" viewBox="0 0 640 220" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <rect width="640" height="220" fill={sky} />
      <circle cx={445 + variation * 3} cy="51" r="24" fill="#f3dea0" />
      <path d="M6 57q48-21 94-2t99 4M365 33q23-8 51-6M502 75q50-13 97-2" stroke="#f8f2e7" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".8" />
      {headland ? <>
        <path d="M0 98h640v122H0z" fill="#5b9eb1" />
        <path d="M0 147q92 17 161-2T350 131q124-14 290 22m-362 25q54-9 104-4m87 17q85-15 141 0" fill="none" stroke="#a9d8d8" strokeWidth="3" opacity=".75" />
        <path d="M0 132c119 8 159-30 227-28 43 2 62 13 119 11 67-4 144-17 172-10-18 17-44 27-85 30-41 4-88 38-141 48-40 7-65 19-82 37H0Z" fill="#636954" />
        <path d="M0 127c103 13 155-28 226-28 41 2 67 15 118 13 57-3 142-18 173-9-23 13-58 20-91 22-33 3-76 25-132 40-78 20-117 32-150 55H0Z" fill="#62964f" />
        <path d="M38 220c49-41 150-55 208-74 35-11 71-27 122-23-51 8-82 27-124 41-69 21-105 43-128 56Z" fill="#a9c46f" />
        <path d="M452 117v-25l15 5-15 5" fill="#f4e3a9" stroke="#f6eee0" strokeWidth="1.5" />
        <path d="M124 196q25-9 62-4-10 15-48 18zM281 147q17-9 43-7-16 13-43 7z" fill="#e1c98b" />
      </> : <>
        <path d="M0 121Q114 58 236 114T478 98Q566 59 640 107V220H0Z" fill={heath ? "#9c937b" : "#899e8b"}/>
        <path d="M0 142q95-41 209-15t209-9q88-31 222 33v69H0Z" fill={heath ? "#767a48" : "#4f8054"} />
        {harbour && <path d="M452 138q103-40 188 3v34q-106-30-175-23Z" fill="#78a8b0" />}
        {!harbour && <path d="M5 171q102-18 207-7l-59 31L0 214z" fill={heath ? "#9a757f" : "#62935e"} />}
        <path d={`M54 220c75-51 150-51 ${221 + variation} -66 48-10 107-20 179-4-82 2-118 21-176 32-34 7-77 21-108 38Z`} fill="#9abb6d" />
        <path d="M266 189q19-15 65-10 16 6-4 11-40 13-61-1m125-41q17-9 56-3 12 3 2 7-44 9-58-4" fill="#e5d19b" />
        {trees.map((x, i) => <Tree key={x} x={x} y={(i % 3) * 7 + 147} height={35 + (i * 13 + variation) % 39} color={i % 2 ? "#3d684d" : "#355f48"} />)}
        <ellipse cx="437" cy="158" rx="48" ry="9" fill="#a8c987" />
        <path d="M437 158v-30l18 6-18 6" fill="#c36549" stroke="#f8edd6" strokeWidth="2" />
      </>}
      <path fill="#f7f0d7" opacity=".13" d="M0 203q192-9 302-37t338 7v2q-150-35-335-7T0 207z" />
    </svg>
  </div>;
}
