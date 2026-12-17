import { hasIrelandStayAndPlay } from "@/lib/ireland-stay-and-play";
import { irelandVerifiedVisitorProfile } from "@/lib/ireland-visitor-profiles";
import { rosslareOldFacilities, rosslareOldBooking } from "@/lib/rosslare-old-visitor";
import { rcdAmenities, rcdEnquiry } from "@/lib/royal-county-down-visitor";
import { doonbegAmenities, doonbegBooking } from "@/lib/doonbeg-visitor";
import { irelandCourseCollection } from "@/lib/ireland-course-collection";
import { irelandClosureDate, irelandVisitorClosure } from "@/lib/ireland-course-calendar";
import IrelandCourseFees, { hasIrelandCoursePricing, irelandSupplementaryRateNotes } from "@/components/IrelandCourseFees";
import IrelandCourseArt from "@/components/IrelandCourseArt";
import { irelandCardSummary } from "@/lib/ireland-card-summary";
import { travelMonth } from "@/lib/portugal-travel-month";
import { courseDiscoveryFilter, isClosedGolfCourse } from "@/lib/course-aliases";
import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import BackButton from "@/components/BackButton";
import CourseNavigationLink from "@/components/CourseNavigationLink";
import CourseCard from "@/components/CourseCard";
import { getPortugalSearchSummaries } from "@/lib/portugal-search-data";
import { portugalCourseArtwork } from "@/lib/portugal-course-summary";
import Breadcrumbs, {
  getIrelandCourseBreadcrumbs,
} from "@/components/Breadcrumbs";
import CourseCTAButtons from "@/components/CourseCTAButtons";
import CourseAddToTripButton from "@/components/CourseAddToTripButton";
import PortugalCourseProfile, { CourseFacilities } from "@/components/PortugalCourseProfile";
import type { Profile } from "@/components/PortugalCourseProfile";
import { isPortugalCourseClosed, PORTUGAL_CLOSED_LABEL } from "@/lib/portugal-visitor-info";

type CoursePageProps = {
  params: Promise<{
    id: string;
  }>;
  searchParams?: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

type Course = {
  id: number;
  course_name: string;
  country?: string | null;
  town: string;
  region: string;
  full_address?: string | null;
  holes: number;
  independent_guest_days: string;
  season: string;
  price_range?: string | null;
  golf_ireland_discount?: string | null;
  course_type?: string | null;
  handicap_required?: boolean | null;
  max_handicap?: number | null;
  website?: string | null;
  phone_number?: string | null;
  notes?: string | null;
  course_image?: string | null;
  latitude?: number | null;
  longitude?: number | null;
};

type NearbyCourse = {
  season?: string | null;
  id: number;
  course_name: string;
  town: string;
  region: string;
  holes?: number | null;
  independent_guest_days: string;
  price_range?: string | null;
  course_type?: string | null;
  course_image?: string | null;
  handicap_required?: boolean | null;
  max_handicap?: number | null;
  latitude: number;
  longitude: number;
  distanceKm: number;
};

type NearbyGuideLink = {
  title: string;
  href: string;
  description: string;
};

const siteUrl = "https://guestplaygolf.com";

function getPortugalShareImage(id: number, artworkUrl?: string | null) {
  const artwork = portugalCourseArtwork(id, artworkUrl);
  // A social preview can't apply our visual crop; don't publish a sprite sheet.
  return artwork && !artwork.crop ? new URL(artwork.url, siteUrl).href : undefined;
}

const irelandGolfHubs = [
  {
    title: "Golf Near Dublin",
    href: "/golf-near-dublin",
    description:
      "Compare visitor-friendly golf within 100 km of Dublin and find more courses for your itinerary.",
    lat: 53.3498,
    lng: -6.2603,
    radiusKm: 100,
  },
  {
    title: "Golf Near Cork",
    href: "/golf-near-cork",
    description:
      "Compare visitor-friendly golf around Cork and the south coast for your golf trip.",
    lat: 51.8985,
    lng: -8.4756,
    radiusKm: 70,
  },
  {
    title: "Golf Near Galway",
    href: "/golf-near-galway",
    description:
      "Compare visitor-friendly golf around Galway and the west of Ireland for your itinerary.",
    lat: 53.2707,
    lng: -9.0568,
    radiusKm: 75,
  },
  {
    title: "Golf Near Belfast",
    href: "/golf-near-belfast",
    description:
      "Compare visitor-friendly golf around Belfast and Northern Ireland for your golf trip.",
    lat: 54.5973,
    lng: -5.9301,
    radiusKm: 100,
  },
  {
    title: "Golf Near Adare Manor",
    href: "/golf-near-adare-manor",
    description:
      "Compare visitor-friendly golf around Adare Manor and the Ryder Cup region.",
    lat: 52.5619,
    lng: -8.7957,
    radiusKm: 100,
  },
];

const switzerlandGolfHubs = [
  {
    title: "Golf Near Zurich",
    href: "/golf-near-zurich",
    description:
      "Compare guest-friendly golf around Zurich, Zug, Aargau and Schwyz.",
    lat: 47.3769,
    lng: 8.5417,
    radiusKm: 85,
  },
  {
    title: "Golf Near Lucerne",
    href: "/golf-near-lucerne",
    description:
      "Explore golf around Lucerne and central Switzerland for independent guests.",
    lat: 47.0502,
    lng: 8.3093,
    radiusKm: 75,
  },
  {
    title: "Golf Near Basel",
    href: "/golf-near-basel",
    description:
      "Compare golf courses around Basel and north-western Switzerland.",
    lat: 47.5596,
    lng: 7.5886,
    radiusKm: 80,
  },
  {
    title: "Golf Near Geneva",
    href: "/golf-near-geneva",
    description:
      "Explore guest golf around Geneva and the western end of Lake Geneva.",
    lat: 46.2044,
    lng: 6.1432,
    radiusKm: 75,
  },
  {
    title: "Golf Near Lausanne",
    href: "/golf-near-lausanne",
    description:
      "Compare golf around Lausanne, Vaud and the Lake Geneva region.",
    lat: 46.5197,
    lng: 6.6323,
    radiusKm: 75,
  },
  {
    title: "Golf in the Swiss Alps",
    href: "/golf-in-the-swiss-alps",
    description:
      "Discover alpine golf courses, mountain settings and shorter Swiss golf seasons.",
    lat: 46.8182,
    lng: 8.2275,
    radiusKm: 135,
  },
];

const regionNames: Record<string, string> = {
  AG: "Aargau",
  AI: "Appenzell Innerrhoden",
  AR: "Appenzell Ausserrhoden",
  BE: "Bern",
  BL: "Basel-Landschaft",
  BS: "Basel-Stadt",
  FR: "Fribourg",
  GE: "Geneva",
  GL: "Glarus",
  GR: "Graubünden",
  JU: "Jura",
  LU: "Lucerne",
  NE: "Neuchâtel",
  NW: "Nidwalden",
  OW: "Obwalden",
  SG: "St. Gallen",
  SH: "Schaffhausen",
  SO: "Solothurn",
  SZ: "Schwyz",
  TG: "Thurgau",
  TI: "Ticino",
  UR: "Uri",
  VD: "Vaud",
  VS: "Valais",
  ZG: "Zug",
  ZH: "Zurich",
};

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("courses")
    .select("id, course_name, country, town, region, course_image")
    .eq("id", Number(resolvedParams.id))
    .single();

  if (!data) {
    return {
      metadataBase: new URL(siteUrl),
      title: "Golf Course | GuestPlayGolf",
      description:
        "Find golf courses for independent guests on GuestPlayGolf.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  if (isClosedGolfCourse(data.id)) {
    return {
      metadataBase: new URL(siteUrl),
      title: `${data.course_name} | Closed | GuestPlayGolf`,
      description: `${data.course_name} is no longer operating as a golf course. Find other visitor courses near ${data.town}.`,
      alternates: { canonical: `${siteUrl}/courses/${data.id}` },
    };
  }

  const country = data.country || "Switzerland";
  const isIreland = country === "Ireland";
  const isPortugal = country === "Portugal";
  const usesVisitorLanguage = isIreland || isPortugal;
  const regionName = regionNames[data.region] || data.region;
  const canonicalUrl = `${siteUrl}/courses/${data.id}`;

  const title = usesVisitorLanguage
    ? `${data.course_name} | Visitor Access & Green Fees | GuestPlayGolf`
    : `${data.course_name} | Guest Play & Handicap | GuestPlayGolf`;

  const description = isIreland
    ? hasIrelandCoursePricing(data.id)
      ? `See ${data.course_name} green fees in ${regionName}, including published prices and dated tee-time quotes where available. Check access and compare nearby golf courses.`
      : `Find visitor access, course information, green-fee guidance and nearby golf courses for ${data.course_name} in ${regionName}.`
    : isPortugal
      ? `Planning to play ${data.course_name}? Find visitor access, the latest published tariff guidance, course information and nearby Algarve golf courses.`
      : `Planning to play ${data.course_name}? Find guest play rules, handicap requirements, course information and nearby golf courses. Planning a golf trip? Use GuestPlayGolf's free trip planner to share and vote with friends.`;

  const openGraphDescription = description;
  const shareImage = isPortugal ? getPortugalShareImage(data.id) : data.course_image;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: openGraphDescription,
      url: canonicalUrl,
      siteName: "GuestPlayGolf",
      images: shareImage
        ? [
            {
              url: shareImage,
              alt: isPortugal
                ? `Original course illustration of ${data.course_name}`
                : `${data.course_name} golf course in ${data.town}`,
            },
          ]
        : undefined,
      type: "website",
    },
  };
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 last:border-b-0">
      <span className="text-sm text-slate-500">{label}</span>

      <span className="text-right text-sm font-semibold text-slate-900">
        {value || "—"}
      </span>
    </div>
  );
}

function getSingleParam(
  value: string | string[] | undefined,
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function isValidTripId(value?: string) {
  return Boolean(value && value !== "undefined" && value !== "null");
}

function getCountryFromSearchParams(
  searchParams: {
    [key: string]: string | string[] | undefined;
  },
  defaultHref: string,
) {
  const countryParam = getSingleParam(searchParams.country)?.toLowerCase();

  if (countryParam === "switzerland") return "Switzerland";
  if (countryParam === "ireland") return "Ireland";
  if (countryParam === "portugal") return "Portugal";

  if (defaultHref.startsWith("/switzerland")) return "Switzerland";
  if (defaultHref.startsWith("/ireland")) return "Ireland";
  if (defaultHref.startsWith("/portugal")) return "Portugal";

  return "Switzerland";
}

function getPlannerHrefFromSearchParams(
  searchParams: {
    [key: string]: string | string[] | undefined;
  },
  defaultHref: string,
) {
  const country = getCountryFromSearchParams(searchParams, defaultHref);
  const tripId = getSingleParam(searchParams.tripId);
  const basePath = country === "Ireland"
    ? "/ireland/planner"
    : country === "Portugal"
      ? "/portugal/planner"
      : "/switzerland/planner";

  if (isValidTripId(tripId)) {
    return `${basePath}?tripId=${encodeURIComponent(tripId as string)}`;
  }

  return basePath;
}

function isPlannerSearchContext(searchParams: {
  [key: string]: string | string[] | undefined;
}) {
  return (
    getSingleParam(searchParams.planner) === "true" ||
    getSingleParam(searchParams.source) === "planner" ||
    isValidTripId(getSingleParam(searchParams.tripId))
  );
}

function getFallbackHrefFromSource(source?: string) {
  if (!source) return null;

  const sourceFallbacks: Record<string, string> = {
    ireland: "/ireland",
    "golf-courses-cork": "/golf-courses-cork",
    "golf-courses-donegal": "/golf-courses-donegal",
    "golf-courses-dublin": "/golf-courses-dublin",
    "golf-courses-kerry": "/golf-courses-kerry",
    "golf-courses-clare": "/golf-courses-clare",
    "golf-courses-galway": "/golf-courses-galway",
    "golf-courses-down": "/golf-courses-down",
    "golf-courses-wicklow": "/golf-courses-wicklow",
    "golf-courses-kildare": "/golf-courses-kildare",
    "links-golf-ireland": "/links-golf-ireland",
    "affordable-links-golf-ireland": "/affordable-links-golf-ireland",
    "links-golf-northern-ireland": "/links-golf-northern-ireland",
    "links-golf-near-dublin": "/links-golf-near-dublin",
    "links-golf-west-coast-ireland": "/links-golf-west-coast-ireland",
    "golf-near-dublin": "/golf-near-dublin",
    "golf-near-cork": "/golf-near-cork",
    "golf-near-galway": "/golf-near-galway",
    "golf-near-belfast": "/golf-near-belfast",
    "golf-near-adare-manor": "/golf-near-adare-manor",
    "portugal/algarve": "/golf-courses-algarve",
    switzerland: "/switzerland",
    "golf-near-zurich": "/golf-near-zurich",
    "golf-near-geneva": "/golf-near-geneva",
    "golf-near-basel": "/golf-near-basel",
    "golf-near-lausanne": "/golf-near-lausanne",
    "golf-near-lucerne": "/golf-near-lucerne",
    "golf-in-the-swiss-alps": "/golf-in-the-swiss-alps",
    "golf-near-st-gallen": "/golf-near-st-gallen",
    "golf-near-lugano": "/golf-near-lugano",
    "golf-near-winterthur": "/golf-near-winterthur",
  };

  return sourceFallbacks[source] || null;
}

function buildFallbackHref(
  searchParams: {
    [key: string]: string | string[] | undefined;
  },
  defaultHref: string,
) {
  const returnTo = getSingleParam(searchParams.returnTo);

  if (returnTo && returnTo.startsWith("/") && !returnTo.startsWith("//")) {
    return returnTo;
  }

  if (isPlannerSearchContext(searchParams)) {
    return getPlannerHrefFromSearchParams(searchParams, defaultHref);
  }

  const sourceFallbackHref = getFallbackHrefFromSource(
    getSingleParam(searchParams.source),
  );

  if (sourceFallbackHref) {
    return sourceFallbackHref;
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "returnTo") continue;

    if (typeof value === "string" && value.trim() !== "") {
      params.set(key, value);
    } else if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item.trim() !== "") {
          params.append(key, item);
        }
      });
    }
  }

  const queryString = params.toString();

  return queryString ? `/results?${queryString}` : defaultHref;
}

function toRad(value: number) {
  return (value * Math.PI) / 180;
}

function getDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
) {
  const earthRadiusKm = 6371;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
}

function getNearbyIrelandGuideLinks(course: Course): NearbyGuideLink[] {
  if (course.latitude == null || course.longitude == null) {
    return [];
  }

  const nearbyLinks: NearbyGuideLink[] = [];

  irelandGolfHubs.forEach((hub) => {
    const distanceKm = getDistanceKm(
      hub.lat,
      hub.lng,
      course.latitude as number,
      course.longitude as number,
    );

    if (distanceKm <= hub.radiusKm) {
      nearbyLinks.push({
        title: hub.title,
        href: hub.href,
        description: hub.description,
      });
    }
  });

  const isLinksCourse =
    course.course_type?.toLowerCase().includes("links") || false;

  if (isLinksCourse) {
    const linksGuides: NearbyGuideLink[] = [
      {
        title: "Links Golf in Ireland",
        href: "/links-golf-ireland",
        description:
          "Compare links golf courses across Ireland and add your preferred options to your itinerary.",
      },
    ];

    if (["€", "€€"].includes(course.price_range?.trim() || "")) {
      linksGuides.push({
        title: "Affordable Links Golf in Ireland",
        href: "/affordable-links-golf-ireland",
        description:
          "Find value-for-money links and coastal hidden gems in Ireland's two lowest visitor price bands.",
      });
    }

    if (["Antrim", "Derry", "Down"].includes(course.region?.trim() || "")) {
      linksGuides.push({
        title: "Links Golf in Northern Ireland",
        href: "/links-golf-northern-ireland",
        description:
          "Compare premium championship links and local coastal courses across Northern Ireland.",
      });
    }

    if (["Donegal", "Sligo", "Mayo", "Galway", "Clare", "Kerry", "Cork"].includes(course.region?.trim() || "")) {
      linksGuides.push({
        title: "Links Golf on Ireland's West Coast",
        href: "/links-golf-west-coast-ireland",
        description:
          "Plan an Atlantic links road trip from Donegal to Cork along Ireland's west coast.",
      });
    }

    nearbyLinks.unshift(...linksGuides);
  }

  const distanceToDublinKm = getDistanceKm(
    53.3498,
    -6.2603,
    course.latitude,
    course.longitude,
  );

  if (isLinksCourse && distanceToDublinKm <= 100) {
    nearbyLinks.splice(1, 0, {
      title: "Best Links Golf Near Dublin",
      href: "/links-golf-near-dublin",
      description:
        "Compare classic Links courses near Dublin and add your preferred options to your itinerary.",
    });
  }

  return nearbyLinks;
}

function getNearbySwitzerlandGuideLinks(course: Course): NearbyGuideLink[] {
  if (course.latitude == null || course.longitude == null) {
    return [];
  }

  return switzerlandGolfHubs
    .map((hub) => {
      const distanceKm = getDistanceKm(
        hub.lat,
        hub.lng,
        course.latitude as number,
        course.longitude as number,
      );

      if (distanceKm > hub.radiusKm) {
        return null;
      }

      return {
        title: hub.title,
        href: hub.href,
        description: hub.description,
        distanceKm,
      };
    })
    .filter(
      (
        link,
      ): link is NearbyGuideLink & {
        distanceKm: number;
      } => Boolean(link),
    )
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .map(({ title, href, description }) => ({
      title,
      href,
      description,
    }));
}

function getWebsiteUrl(website?: string | null) {
  if (!website) return null;

  const trimmed = website.trim();

  if (!trimmed) return null;

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

function getAccessLabel(access: string, country: string) {
  const cleanAccess = access.trim();
  const usesVisitorLanguage = country === "Ireland" || country === "Portugal";

  if (cleanAccess === "Limited Access" || cleanAccess === "Limited") {
    return usesVisitorLanguage
      ? "Limited Visitor Access"
      : "Limited Guest Access";
  }

  if (cleanAccess === "Resort") {
    return "Resort Access";
  }

  if (usesVisitorLanguage) {
    if (cleanAccess === "Everyday") return "Visitors Everyday";
    if (cleanAccess === "Weekdays") return "Visitors Weekdays";
    if (cleanAccess === "Weekend") return "Visitors Weekend";

    if (cleanAccess.startsWith("Guests ")) {
      return cleanAccess.replace("Guests", "Visitors");
    }

    return `Visitors ${cleanAccess}`;
  }

  if (cleanAccess === "Everyday") return "Guests Everyday";
  if (cleanAccess === "Weekdays") return "Guests Weekdays";
  if (cleanAccess === "Weekend") return "Guests Weekend";

  if (cleanAccess.startsWith("Guests ")) {
    return cleanAccess;
  }

  return `Guests ${cleanAccess}`;
}

function getNearbyCourseHandicapLabel(course: NearbyCourse) {
  if (course.max_handicap != null) {
    return `HCP ${course.max_handicap}`;
  }

  if (course.handicap_required) {
    return "HCP required";
  }

  return "HCP not specified";
}

function shouldShowIrelandHandicap(maxHandicap?: number | null) {
  if (maxHandicap === undefined || maxHandicap === null) return false;

  return maxHandicap > 0 && maxHandicap < 54;
}

export default async function CoursePage({
  params,
  searchParams,
}: CoursePageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = searchParams ? await searchParams : {};

  const supabase = await createClient();

  const { data, error } = await supabase
    .from("courses")
    .select(
      "id, course_name, country, town, region, full_address, holes, independent_guest_days, season, price_range, golf_ireland_discount, course_type, handicap_required, max_handicap, website, phone_number, notes, course_image, latitude, longitude",
    )
    .eq("id", Number(resolvedParams.id))
    .single();

  if (error || !data) {
    const fallbackHref = buildFallbackHref(
      resolvedSearchParams,
      "/switzerland",
    );

    return (
      <main className="min-h-screen bg-stone-100 px-4 py-6">
        <div className="mx-auto max-w-[480px] rounded-[28px] bg-white p-6 shadow-sm lg:max-w-[1120px]">
          <BackButton
            fallbackHref={fallbackHref}
            courseId={Number(resolvedParams.id)}
            className="inline-block text-slate-700"
          >
            ← Back
          </BackButton>

          <h1 className="mt-4 text-xl font-semibold text-slate-900">
            Course not found
          </h1>
        </div>
      </main>
    );
  }

  const course = data as Course;
  if (isClosedGolfCourse(course.id)) {
    const alternatives = "/results?country=ireland&region=Tipperary";
    return (
      <main className="min-h-screen bg-stone-100 px-4 py-6">
        <article className="mx-auto max-w-[720px] space-y-4 rounded-[28px] bg-white p-6 shadow-sm">
          <BackButton fallbackHref={alternatives} courseId={course.id} className="text-sm font-semibold text-emerald-800">← Back</BackButton>
          <div>
            <p className="text-sm text-slate-600">{course.town}, {course.region}</p>
            <h1 className="mt-1 text-2xl font-semibold text-slate-900">{course.course_name}</h1>
          </div>
          <p className="rounded-xl bg-amber-50 p-3 font-semibold text-amber-950">Closed</p>
          <p className="text-sm text-slate-700">Slievenamon is no longer operating as a golf course.</p>
          <Link href={alternatives} className="inline-block text-sm font-semibold text-emerald-800">Find other golf courses in Tipperary →</Link>
        </article>
      </main>
    );
  }

  const country = course.country || "Switzerland";
  const isIreland = country === "Ireland";
  const isPortugal = country === "Portugal";
  const irelandTravelMonth = isIreland ? travelMonth(resolvedSearchParams.travelMonth) : "";
  if (Object.keys(resolvedSearchParams).some(key => key !== "travelMonth") ||
      (Object.hasOwn(resolvedSearchParams,"travelMonth") && !irelandTravelMonth)) {
    permanentRedirect(`/courses/${encodeURIComponent(resolvedParams.id)}${irelandTravelMonth ? `?travelMonth=${irelandTravelMonth}` : ""}`);
  }
  const irelandInfo = isIreland ? irelandCardSummary(course.id) : null;
  const irelandCollection = isIreland ? irelandCourseCollection(course.id, course.region) : null;
  const stayAndPlay = isIreland && hasIrelandStayAndPlay(course.id);
  const portugalClosed = isPortugal && isPortugalCourseClosed(course.season);
  let portugalProfile: Profile | null = null;
  if (isPortugal) {
    const { data: enriched } = await supabase.rpc("get_portugal_course_profile_v11", { p_course_id: course.id });
    portugalProfile = enriched as Profile | null;
  }
  const usesVisitorLanguage = isIreland || isPortugal;
  const regionName = regionNames[course.region] || course.region;
  const courseBreadcrumbs = isIreland
    ? getIrelandCourseBreadcrumbs(
        course.id,
        course.course_name,
        course.region,
        getSingleParam(resolvedSearchParams.source),
      )
    : isPortugal
      ? [
          { label: "Home", href: "/" },
          { label: "Golf in the Algarve", href: "/golf-courses-algarve" },
          { label: course.course_name, href: `/courses/${course.id}` },
        ]
      : null;

  const countryHref = isIreland
    ? "/ireland"
    : isPortugal
      ? "/golf-courses-algarve"
      : "/switzerland";
  const fallbackHref = buildFallbackHref(resolvedSearchParams, countryHref);

  const regionHref = isIreland
    ? "/ireland"
    : isPortugal
      ? "/golf-courses-algarve"
      : `/switzerland/${course.region.toLowerCase()}`;

  const priceGuideHref = isIreland
    ? "/ireland#pricing-guide"
    : isPortugal
      ? "/golf-courses-algarve#pricing-guide"
      : "/switzerland#pricing-guide";

  const regionLinkText = isIreland
    ? "Explore more golf in Ireland"
    : isPortugal
      ? "Explore more golf in the Algarve"
      : `Explore more golf in ${regionName}`;

  const nearbyIrelandGuideLinks = isIreland
    ? getNearbyIrelandGuideLinks(course)
    : [];

  const nearbySwitzerlandGuideLinks = !isIreland && !isPortugal
    ? getNearbySwitzerlandGuideLinks(course)
    : [];

  const nearbyGuideLinks = isIreland
    ? nearbyIrelandGuideLinks
    : isPortugal
      ? []
      : nearbySwitzerlandGuideLinks;

  let nearbyCourses: NearbyCourse[] = [];

  if (course.latitude != null && course.longitude != null) {
    let nearbyCourseQuery = supabase
      .from("courses")
      .select(
        "id, course_name, country, town, region, holes, independent_guest_days, season, price_range, course_type, course_image, handicap_required, max_handicap, latitude, longitude",
      )
      .not("id", "in", courseDiscoveryFilter)
      .neq("id", course.id)
      .not("latitude", "is", null)
      .not("longitude", "is", null)
      .limit(300);

    if (isIreland || isPortugal) {
      nearbyCourseQuery = nearbyCourseQuery.eq("country", country);
    } else {
      nearbyCourseQuery = nearbyCourseQuery.or(
        "country.eq.Switzerland,country.is.null",
      );
    }

    const { data: nearbyCourseData } = await nearbyCourseQuery;

    nearbyCourses = (nearbyCourseData || [])
      .filter(nearbyCourse => !isPortugal || !isPortugalCourseClosed(nearbyCourse.season))
      .map((nearbyCourse) => {
        const latitude = Number(nearbyCourse.latitude);
        const longitude = Number(nearbyCourse.longitude);

        if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
          return null;
        }

        return {
          ...nearbyCourse,
          latitude,
          longitude,
          distanceKm: getDistanceKm(
            course.latitude as number,
            course.longitude as number,
            latitude,
            longitude,
          ),
        } as NearbyCourse;
      })
      .filter((nearbyCourse): nearbyCourse is NearbyCourse =>
        Boolean(nearbyCourse),
      )
      .sort((a, b) => a.distanceKm - b.distanceKm)
      .slice(0, 4);
  }

  const portugalNearbySummaries = isPortugal
    ? await getPortugalSearchSummaries(nearbyCourses)
    : {};

  const latParam = getSingleParam(resolvedSearchParams.lat);
  const lngParam = getSingleParam(resolvedSearchParams.lng);

  let distanceBadge: string | null = null;
  let distanceKmForPlanner: number | undefined;

  if (
    latParam &&
    lngParam &&
    course.latitude != null &&
    course.longitude != null
  ) {
    const userLat = Number(latParam);
    const userLng = Number(lngParam);

    if (!Number.isNaN(userLat) && !Number.isNaN(userLng)) {
      const distanceKm = getDistanceKm(
        userLat,
        userLng,
        course.latitude,
        course.longitude,
      );

      distanceKmForPlanner = distanceKm;
      distanceBadge = `📍 ${distanceKm.toFixed(1)} km`;
    }
  }

  const websiteUrl = getWebsiteUrl(course.website);
  const verifiedVisitor = isIreland ? irelandVerifiedVisitorProfile(course.id,course.region) : null;
  const supplementaryRates = isIreland ? irelandSupplementaryRateNotes(course.id) : null;

  const directionsQuery = encodeURIComponent(
    verifiedVisitor ? `${course.course_name}, ${verifiedVisitor.address}` : `${course.course_name}, ${course.town}, ${course.region}, ${country}`,
  );

  const directionsUrl = verifiedVisitor?.directionsPlaceId
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(verifiedVisitor.address)}&destination_place_id=${encodeURIComponent(verifiedVisitor.directionsPlaceId)}`
    : `https://www.google.com/maps/search/?api=1&query=${directionsQuery}`;

  const handicapText =
    course.max_handicap != null
      ? `Max Handicap ${course.max_handicap}`
      : course.handicap_required
        ? "Handicap Required"
        : "Handicap Not Specified";

  const closure = isIreland ? irelandVisitorClosure(course.id, irelandTravelMonth) : null;
  const pendingReopening = Boolean(closure && verifiedVisitor?.pendingReopening);
  const oldHead = isIreland && course.id === 103;
  const doonbeg = isIreland && course.id === 99;
  const rcd = course.id === 112 && irelandCollection?.jurisdiction === "northern-ireland";
  const rosslareOld = isIreland && course.id === 201 && Boolean(irelandCollection);
  const visitorPilot = doonbeg || rcd || rosslareOld || Boolean(verifiedVisitor);
  const accessLabel = closure
    ? verifiedVisitor?.pendingReopening?.notice ? "Redevelopment closure" : (doonbeg || verifiedVisitor) && !closure.full ? "Partial month closure" : "Closed through " + irelandClosureDate(closure.through)
    : oldHead ? "Seasonal visitor access"
    : getAccessLabel(course.independent_guest_days, country);

  const golfIrelandDiscountText =
    course.golf_ireland_discount &&
    course.golf_ireland_discount.trim() !== ""
      ? course.golf_ireland_discount
      : "Not specified";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "GolfCourse",
    name: course.course_name,
    url: `${siteUrl}/courses/${course.id}`,
    image: isPortugal
      ? getPortugalShareImage(course.id, portugalProfile?.artworkUrl)
      : course.course_image || undefined,
    telephone: course.phone_number || undefined,
    description: isIreland
      ? `Visitor information for ${course.course_name} and free Irish golf trip planning tools from GuestPlayGolf.`
      : isPortugal
        ? `Visitor access, the latest published tariff guidance and nearby Algarve golf courses for ${course.course_name} on GuestPlayGolf.`
        : `Guest access, handicap information and nearby Swiss golf courses for ${course.course_name} on GuestPlayGolf.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: verifiedVisitor ? verifiedVisitor.address : course.full_address || undefined,
      addressLocality: course.town,
      addressRegion: regionName,
      addressCountry: isIreland ? "IE" : isPortugal ? "PT" : "CH",
    },
    geo:
      course.latitude != null && course.longitude != null
        ? {
            "@type": "GeoCoordinates",
            latitude: course.latitude,
            longitude: course.longitude,
          }
        : undefined,
  };

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-4 pb-28 lg:px-5 lg:py-6">
      <Script id="course-structured-data" type="application/ld+json">
        {JSON.stringify(structuredData)}
      </Script>

      <Script id="course-view-events" strategy="afterInteractive">
        {`
          if (window.gtag) {
            window.gtag('event', 'view_course_detail', {
              course_name: ${JSON.stringify(course.course_name)},
              course_id: ${JSON.stringify(String(course.id))},
              region: ${JSON.stringify(course.region)},
              country: ${JSON.stringify(country)}
            });
          }
        `}
      </Script>

      <div className="mx-auto max-w-[480px] lg:max-w-[1120px]">
        {courseBreadcrumbs && (
          <Breadcrumbs items={courseBreadcrumbs} compact />
        )}

        <article className="overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-slate-200/60">
          {isPortugal ? (
            <>
              <div className="px-5 pt-5 lg:px-8">
                <BackButton fallbackHref={fallbackHref} courseId={course.id} preferPortugalSearchReturn className="text-sm font-semibold text-emerald-800">← Back</BackButton>
              </div>
              <PortugalCourseProfile closed={portugalClosed} priceDate={new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date())} profile={portugalProfile} key={course.id} id={course.id} name={course.course_name} town={course.town} region={regionName} holes={course.holes} access={portugalClosed ? PORTUGAL_CLOSED_LABEL : accessLabel} season={portugalClosed ? "" : course.season} type={course.course_type} price={course.price_range} distance={distanceBadge}/>
            </>
          ) : irelandCollection ? (
            <>
              <div className="px-5 pt-5 lg:px-8">
                <BackButton fallbackHref={fallbackHref} courseId={course.id} className="text-sm font-semibold text-emerald-800">← Back</BackButton>
              </div>
              <PortugalCourseProfile collection={irelandCollection} stayAndPlay={stayAndPlay} closed={false} priceDate=""
                profile={{ artworkUrl: null, bookingUrl: null, tees: irelandCollection.tees, amenities: [], fees: [] }}
                id={course.id} name={course.course_name} town={course.town} region={regionName}
                holes={course.holes} access={accessLabel} season="" type={course.course_type} distance={distanceBadge} />
            </>
          ) : (
            <>
          <div className="relative h-60 w-full overflow-hidden bg-slate-200 sm:h-72 lg:h-[420px]">
            {isIreland ? <IrelandCourseArt id={course.id} type={course.course_type} fill /> : course.course_image ? (
              <img
                src={course.course_image}
                alt={`${course.course_name} golf course in ${course.town}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[15px] text-slate-500">
                No image available
              </div>
            )}

            <div className="absolute inset-x-0 top-0 p-4 lg:p-6">
              <BackButton
                fallbackHref={fallbackHref}
                courseId={course.id}
                className="rounded-full bg-white px-3 py-2 text-[14px] font-medium text-slate-800 shadow-sm"
              >
                ← Back
              </BackButton>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 via-black/25 to-transparent lg:h-56" />

            <div className="absolute inset-x-0 bottom-0 hidden px-8 pb-8 text-white lg:block">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/75">
                {isIreland
                  ? "Irish golf course"
                  : isPortugal
                    ? "Algarve golf course"
                    : "Swiss golf course"}
              </p>

              <h1 className="mt-2 max-w-[760px] text-[38px] font-bold leading-tight">
                {course.course_name}
              </h1>

              <p className="mt-2 text-[16px] text-white/90">
                {course.town}, {regionName}
              </p>

              {distanceBadge && (
                <p className="mt-2 text-sm font-semibold text-white/90">
                  {distanceBadge}
                </p>
              )}
            </div>
          </div>


            </>
          )}
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px]">
            {!isPortugal && (
              <>

            <div className="border-b border-slate-200 px-5 pb-5 pt-5 lg:col-span-2 lg:px-8 lg:py-6">
              {!irelandCollection && <div className="lg:hidden">
                <h1 className="text-[22px] font-bold text-slate-900">
                  {course.course_name}
                </h1>

                <p className="mt-2 text-[14px] text-slate-500">
                  {course.town}, {regionName}
                </p>

                {distanceBadge && (
                  <p className="mt-2 text-sm text-slate-600">
                    {distanceBadge}
                  </p>
                )}
              </div>}

              <div className="flex flex-wrap gap-2 pt-2 lg:pt-0">
                {usesVisitorLanguage ? (
                  <>
                    {course.course_type && !irelandCollection && (
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-slate-700">
                        {course.course_type}
                      </span>
                    )}

                    {!isIreland && course.price_range && (
                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-[12px] font-bold text-yellow-800">
                        {course.price_range}
                      </span>
                    )}

                    {!irelandCollection && <span className={`rounded-full px-3 py-1 text-[12px] font-medium ${closure ? "bg-amber-100 text-amber-950" : "bg-emerald-100 text-emerald-800"}`}>
                      {accessLabel}
                    </span>}

                    {!rosslareOld && !verifiedVisitor && shouldShowIrelandHandicap(course.max_handicap) && (
                      <span className="rounded-full bg-blue-100 px-3 py-1 text-[12px] font-medium text-blue-800">
                        Max Handicap {course.max_handicap}
                      </span>
                    )}

                    {stayAndPlay && !irelandCollection && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-medium text-emerald-800">
                        Stay &amp; Play
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-[12px] font-medium text-emerald-800">
                      {accessLabel}
                    </span>

                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[12px] font-medium text-amber-800">
                      {handicapText}
                    </span>

                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[12px] font-medium text-slate-700">
                      {course.holes} Holes
                    </span>
                  </>
                )}
              </div>

              {oldHead && <p className="mt-3 text-sm text-slate-700">
                2027 visitor season: 14 April–31 October. <a className="text-emerald-800 underline" href="https://www.oldhead.com/rates-reservations/">Club dates and rates</a>
              </p>}
              {!isIreland && <Link
                href={priceGuideHref}
                className="mt-3 inline-block text-sm font-semibold text-emerald-700 no-underline hover:text-emerald-900"
              >
                Price guide →
              </Link>}
            </div>

            {isIreland && !pendingReopening && <IrelandCourseFees id={course.id} month={irelandTravelMonth} storedDiscount={golfIrelandDiscountText} seasonNotes={doonbeg ? ["Visitor season starts 27 March 2027.", "Reduced visitor schedule 1 November 2026 to 26 March 2027."] : rosslareOld ? ["April to October · 2027 tariff", "November to March · 2027 tariff"] : undefined} />}
            {isIreland && <Link href={priceGuideHref} className="mx-5 mb-4 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-900 lg:col-span-2 lg:mx-8">Price bands →</Link>}
            {doonbeg && <CourseFacilities known={doonbegAmenities}
              notes={{driving_range:"Closed through 1 May 2027.",putting_green:"Check availability during range works.",chipping_area:"Check availability during range works.",practice_bunker:"Check availability during range works.",buggy_hire:"Advance approval and medical certificate required. A caddie drives.",caddies:"Reserve in advance.",forecaddies:"Reserve in advance. Minimum three players.",golf_lessons:"Private and group lessons."}} />}
            {rcd && <CourseFacilities known={rcdAmenities}
              notes={{warm_up_area:"Staffed warm-up area; the club arranges transport.",caddies:"At least one caddie or forecaddie per group.",forecaddies:"The club arranges one if you have not pre-booked a caddie."}} />}
            {rcd && <p className="border-b border-slate-200 px-5 py-3 text-sm text-slate-600 lg:col-span-2 lg:px-8">The club does not accommodate golf buggies.</p>}
            {verifiedVisitor && <CourseFacilities known={verifiedVisitor.facilities} notes={verifiedVisitor.facilityNotes} />}
            {rosslareOld && <CourseFacilities known={rosslareOldFacilities}
              notes={{driving_range:"Six covered bays; iron practice and outdoor grass areas in suitable conditions.",putting_green:"Three greens, including two by the clubhouse.",chipping_area:"Pitching practice.",available_buggy_hire:"Reserve in advance, subject to availability.",club_hire:"Rental sets from the pro shop.",golf_lessons:"PGA individual and group lessons, including indoors.",restaurant:"La Vista Café & Restaurant."}} />}
            {irelandInfo?.tees.length ? <details className="border-b border-slate-200 px-5 py-4 lg:col-span-2 lg:px-8">
              <summary className="cursor-pointer font-semibold text-emerald-900">Tee ratings and slope</summary>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">{irelandInfo.tees.map((tee,i)=><div key={i} className="rounded-xl bg-slate-50 p-3 text-sm"><dt className="font-bold">{tee.name}</dt><dd>Par {tee.par} · Course rating {tee.rating} · Slope {tee.slope}{tee.yards ? ` · ${tee.yards} yd` : ""}</dd></div>)}</dl>
            </details> : null}
            {!visitorPilot && <div className="border-b border-slate-200 lg:col-span-2">
              <div className="lg:grid lg:grid-cols-3">
                <DetailRow label="Season" value={oldHead ? "14 April–31 October 2027" : course.season} />

                {isIreland ? (
                  <>
                    <DetailRow
                      label="Holes"
                      value={`${course.holes} holes`}
                    />

                    {!irelandCollection && irelandInfo?.par && <DetailRow label="Par" value={String(irelandInfo.par)} />}
                  </>
                ) : isPortugal ? (
                  <>
                    <DetailRow
                      label="Holes"
                      value={`${course.holes} holes`}
                    />

                    <DetailRow
                      label="GPG price band"
                      value={course.price_range || "Not listed"}
                    />
                  </>
                ) : (
                  <>
                    <DetailRow
                      label="Price"
                      value={course.price_range || "Not listed"}
                    />

                    <DetailRow
                      label="Location"
                      value={`${course.town}, ${regionName}`}
                    />
                  </>
                )}
              </div>
            </div>}


              </>
            )}
            <div className="grid min-w-0 lg:col-span-2 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
              <aside className="order-1 border-b border-slate-200 px-5 py-5 lg:col-start-2 lg:row-start-1 lg:border-b-0 lg:border-l lg:px-6 lg:py-6">
                <div className="lg:sticky lg:top-6">
                  {isIreland && (pendingReopening || (closure?.full && (irelandTravelMonth || verifiedVisitor))) ? (
                    <p className="rounded-2xl bg-amber-50 p-4 text-sm font-medium text-amber-950">{verifiedVisitor?.pendingReopening?.notice ?? <>Closed to visitors {irelandTravelMonth ? "in your selected month" : "at the moment"}. Choose another month to plan a round here.</>}</p>
                  ) : isIreland || (isPortugal && !portugalClosed) ? (
                    <CourseAddToTripButton
                      compact={visitorPilot}
                      country={isPortugal ? "Portugal" : "Ireland"}
                      travelMonth={irelandTravelMonth}
                      course={{
                        id: course.id,
                        course_name: course.course_name,
                        town: course.town,
                        region: course.region,
                        holes: course.holes,
                        independent_guest_days:
                          course.independent_guest_days,
                        price_range: course.price_range || undefined,
                        course_type: course.course_type || undefined,
                        course_image: course.course_image || undefined,
                        distance: distanceKmForPlanner,
                        latitude: course.latitude || undefined,
                        longitude: course.longitude || undefined,
                        max_handicap: course.max_handicap || undefined,
                      }}
                    />
                  ) : (
                    <div className="rounded-3xl bg-emerald-50 p-5 ring-1 ring-emerald-100">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
                        {isPortugal ? "Algarve trip planning" : "Independent guest golf"}
                      </p>

                      <h2 className="mt-2 text-[19px] font-bold text-slate-900">
                        {isPortugal
                          ? "Compare courses from your Algarve base"
                          : `Compare golf near ${course.town}`}
                      </h2>

                      <p className="mt-3 text-sm leading-6 text-slate-700">
                        {isPortugal
                          ? "Choose where you are staying, then compare distances, visitor access and the latest published tariff guidance before booking."
                          : "Review nearby Swiss courses, guest access and handicap requirements before deciding where to play."}
                      </p>

                      <Link
                        href={isPortugal
                          ? "/golf-courses-algarve#courses"
                          : `/filters?country=Switzerland&where=${encodeURIComponent(course.town)}`}
                        className="mt-5 block rounded-full bg-emerald-800 px-5 py-3 text-center text-sm font-semibold text-white no-underline"
                      >
                        {isPortugal
                          ? "Compare Algarve Golf Courses"
                          : "Search Swiss Golf Courses"}
                      </Link>
                    </div>
                  )}

                  {nearbyGuideLinks.length > 0 && (
                    <div className="mt-5 hidden rounded-3xl bg-white p-5 ring-1 ring-slate-200 lg:block">
                      <h2 className="text-[17px] font-semibold text-slate-900">
                        Explore nearby golf guides
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {isIreland
                          ? "Compare broader golf areas and continue building your itinerary."
                          : "Compare practical Swiss golf bases and discover more courses for independent guests."}
                      </p>

                      <div className="mt-4 grid gap-3">
                        {nearbyGuideLinks.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="block rounded-2xl bg-slate-50 px-4 py-4 no-underline ring-1 ring-slate-200 transition hover:bg-slate-100"
                          >
                            <div className="text-sm font-semibold text-slate-900">
                              {link.title} →
                            </div>

                            <p className="mt-1 text-sm leading-5 text-slate-600">
                              {link.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-5 hidden rounded-3xl bg-white p-5 ring-1 ring-slate-200 lg:block">
                    <h2 className="text-[17px] font-semibold text-slate-900">
                      {isIreland
                        ? "Explore golf across Ireland"
                          : isPortugal
                            ? "Explore golf across the Algarve"
                            : `Golf in ${regionName}`}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {isIreland
                        ? "Browse more Irish courses, regional guides and trip-planning tools."
                          : isPortugal
                            ? "Compare Algarve courses from your accommodation base and review the latest published tariff guidance."
                            : `Browse more golf courses and guest information across ${regionName}.`}
                    </p>

                    <Link
                      href={regionHref}
                      className="mt-4 inline-block text-sm font-semibold text-emerald-700 no-underline"
                    >
                      {regionLinkText} →
                    </Link>
                  </div>
                </div>
              </aside>

              <div className="order-2 min-w-0 lg:col-start-1 lg:row-start-1">
                {(course.notes || verifiedVisitor || doonbeg || rcd || rosslareOld || !!supplementaryRates?.notes.length || !!supplementaryRates?.examples.length) && (
                  <section className="border-b border-slate-200 px-5 py-5 lg:px-8 lg:py-7">
                    {isIreland ? <>
                      <h2 className="text-[21px] font-semibold text-slate-900">Notes</h2>
                      <div className="mt-2 text-sm text-slate-700">
                    {verifiedVisitor && <>
                      <p className="mt-1">{verifiedVisitor.visitorAccess}</p>
                      {verifiedVisitor.visitorTerms && <p className="mt-1">{verifiedVisitor.visitorTerms}</p>}
                    </>}
                    {supplementaryRates?.notes.map(note=><p key={note} className="mt-1">{note}</p>)}
                    {!!supplementaryRates?.examples.length && <details className="mt-2">
                      <summary className="cursor-pointer font-semibold text-emerald-900">Tee-sheet prices</summary>
                      <p className="mt-1 text-xs text-slate-600">Prices for the dates checked.</p>
                      <ul className="mt-1 space-y-1">{supplementaryRates.examples.map((entry,i)=><li key={i}>
                        {entry.date}{entry.short ? " · Shorter round" : ""} · {entry.band}
                      </li>)}</ul>
                    </details>}
                    {doonbeg && <>
                      <p className="mt-1">Winter opening and routing vary. The course uses a 13-hole layout on open days through 19 March 2027. The club lists 25 March separately; confirm the routing if visiting 20–25 March.</p>
                      <p className="mt-1">Closed 23–26 December and 4 January–4 February. Full-season access is listed from 27 March 2027.</p>
                    </>}
                    {rcd && <p className="mt-1">2027 visitor requests: 19 April to 15 October. Visitor times are limited to Monday, Tuesday, Thursday, Friday and Sunday. Four-ball play with at least one caddie or forecaddie per group.</p>}
                    {rosslareOld && <p className="mt-1">Handicap limit: men 28, women 36, or an equivalent standard of play if you do not have an official handicap. Pay online, check in at the golf shop and select the Old Course rather than the separate 12-hole Burrow Links. Weekend rates also apply on bank holidays.</p>}
                      </div>
                    </> : <>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald-800">Course overview</p>
                      <h2 className="mt-1 text-[21px] font-semibold text-slate-900">
                        {isPortugal ? "Visitor information" : "Independent guest information"}
                      </h2>
                    </>}
                    {(course.notes || verifiedVisitor) && (
                    <p className="mt-4 whitespace-pre-line text-[15px] leading-7 text-slate-600">
                      {verifiedVisitor
                        ? verifiedVisitor.overview
                        : oldHead
                        ? (course.notes ?? "").split("\n\nGPG Price Guide:")[0].replace(
                            "Visitor access is available during the playing season, with the course operating from late April through October.",
                            "The club’s published 2027 visitor season is 14 April to 31 October. The course is closed from 1 November 2026 through 13 April 2027.",
                          ).replace(
                            "Handicap requirements are not specified, with six tee options on every hole allowing golfers of different abilities to play the course.",
                            "An official handicap is required: maximum 24 for men and 36 for women.",
                          )
                        : isIreland || (isPortugal && portugalProfile) ? (course.notes ?? "").split("\n\nGPG Price Guide:")[0] : course.notes}
                    </p>
                    )}
                  </section>
                )}

                {nearbyCourses.length > 0 && (
                  <section className="border-b border-slate-200 px-5 py-5 lg:px-8 lg:py-7">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
                      {isIreland ? "Continue planning" : "Keep exploring"}
                    </p>

                    <h2 className="mt-1 text-[21px] font-semibold text-slate-900">
                      Golf courses near {course.course_name}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {isIreland
                        ? "Compare nearby courses and add more options to your golf trip itinerary."
                        : isPortugal
                          ? "Compare nearby Algarve courses, visitor access and the latest published tariff guidance before choosing where to play."
                          : "Compare nearby Swiss courses, guest access and handicap requirements before choosing where to play."}
                    </p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {nearbyCourses.map((nearbyCourse) => isIreland ? (
                        <CourseCard key={nearbyCourse.id} id={nearbyCourse.id} country="Ireland"
                          course_name={nearbyCourse.course_name} town={nearbyCourse.town} region={nearbyCourse.region}
                          holes={nearbyCourse.holes ?? undefined} independent_guest_days={nearbyCourse.independent_guest_days}
                          price_range={nearbyCourse.price_range ?? undefined} course_type={nearbyCourse.course_type ?? undefined}
                          distance={nearbyCourse.distanceKm} max_handicap={nearbyCourse.max_handicap ?? undefined}
                          irelandTravelMonth={irelandTravelMonth} displayOnly={!visitorPilot} viewOnly={visitorPilot} />
                      ) : isPortugal ? (
                        <CourseCard
                          key={nearbyCourse.id}
                          id={nearbyCourse.id}
                          country="Portugal"
                          course_name={nearbyCourse.course_name}
                          town={nearbyCourse.town}
                          region={nearbyCourse.region}
                          holes={nearbyCourse.holes ?? undefined}
                          independent_guest_days={nearbyCourse.independent_guest_days}
                          season={nearbyCourse.season ?? undefined}
                          price_range={nearbyCourse.price_range ?? undefined}
                          course_type={nearbyCourse.course_type ?? undefined}
                          max_handicap={nearbyCourse.max_handicap ?? undefined}
                          distance={nearbyCourse.distanceKm}

                          portugalSummary={portugalNearbySummaries[nearbyCourse.id]}
                          portugalPlannerFooter={
                            <CourseNavigationLink
                              courseId={nearbyCourse.id}
                              className="inline-flex min-h-11 w-full items-center justify-center gap-1 rounded-lg border border-emerald-900/10 bg-[#f4f7f1] px-3 py-2 text-center text-xs font-semibold text-emerald-900 no-underline hover:bg-emerald-50"
                            >
                              View Course <span aria-hidden="true">↗</span>
                            </CourseNavigationLink>
                          }
                        />
                      ) : (
                        <CourseNavigationLink
                          key={nearbyCourse.id}
                          courseId={nearbyCourse.id}
                          className="group overflow-hidden rounded-3xl bg-slate-50 no-underline ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md"
                        >
                          <div className="h-40 w-full bg-slate-200">
                            {nearbyCourse.course_image ? (
                              <img
                                src={nearbyCourse.course_image}
                                alt={`${nearbyCourse.course_name} golf course`}
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                              />
                            ) : (
                              <div className="flex h-full w-full items-center justify-center px-3 text-center text-xs text-slate-500">
                                No image
                              </div>
                            )}
                          </div>

                          <div className="p-4">
                            <h3 className="text-[15px] font-semibold leading-5 text-slate-900">
                              {nearbyCourse.course_name}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                              {nearbyCourse.town} ·{" "}
                              {nearbyCourse.distanceKm.toFixed(1)} km away
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {usesVisitorLanguage ? (
                                <>
                                  {nearbyCourse.course_type && (
                                    <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200">
                                      {nearbyCourse.course_type}
                                    </span>
                                  )}

                                  {nearbyCourse.price_range && (
                                    <span className="rounded-full bg-yellow-100 px-2 py-1 text-[10px] font-bold text-yellow-800">
                                      {nearbyCourse.price_range}
                                    </span>
                                  )}

                                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-medium text-emerald-800">
                                    {getAccessLabel(
                                      nearbyCourse.independent_guest_days,
                                      country,
                                    )}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-medium text-emerald-800">
                                    {getAccessLabel(
                                      nearbyCourse.independent_guest_days,
                                      "Switzerland",
                                    )}
                                  </span>

                                  <span className="rounded-full bg-amber-100 px-2 py-1 text-[10px] font-medium text-amber-800">
                                    {getNearbyCourseHandicapLabel(
                                      nearbyCourse,
                                    )}
                                  </span>

                                  {nearbyCourse.holes != null && (
                                    <span className="rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-slate-700 ring-1 ring-slate-200">
                                      {nearbyCourse.holes} holes
                                    </span>
                                  )}
                                </>
                              )}
                            </div>

                            <p className="mt-4 text-sm font-semibold text-emerald-700">
                              View course →
                            </p>
                          </div>
                        </CourseNavigationLink>
                      ))}
                    </div>
                  </section>
                )}

                {nearbyGuideLinks.length > 0 && (
                  <section className="border-b border-slate-200 px-5 py-5 lg:hidden">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
                      Keep exploring
                    </p>

                    <h2 className="mt-1 text-[21px] font-semibold text-slate-900">
                      Explore nearby golf guides
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {isIreland
                        ? "Compare broader golf areas and continue building your itinerary."
                        : "Compare nearby Swiss golf hubs and discover more courses for independent guests."}
                    </p>

                    <div className="mt-4 grid gap-3">
                      {nearbyGuideLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block rounded-2xl bg-slate-50 px-4 py-4 no-underline ring-1 ring-slate-200"
                        >
                          <div className="text-sm font-semibold text-slate-900">
                            {link.title} →
                          </div>

                          <p className="mt-1 text-sm leading-5 text-slate-600">
                            {link.description}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                <section className="px-5 py-5 lg:hidden">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-emerald-800">
                    {isIreland
                      ? "Across Ireland"
                      : isPortugal
                        ? "Across the Algarve"
                        : regionName}
                  </p>

                  <Link
                    href={regionHref}
                    className="mt-2 inline-block text-sm font-semibold text-emerald-700 no-underline"
                  >
                    {regionLinkText} →
                  </Link>
                </section>
              </div>
            </div>
          </div>
        </article>
      </div>

      <CourseCTAButtons
        bookingUrl={isPortugal && !portugalClosed ? portugalProfile?.bookingUrl : doonbeg && !closure?.full ? doonbegBooking : rcd ? rcdEnquiry : rosslareOld ? rosslareOldBooking : verifiedVisitor && !closure?.full && !pendingReopening ? verifiedVisitor.bookingUrl : null}
        bookingLabel={rcd ? "Request a tee time" : verifiedVisitor?.bookingLabel}
        websiteUrl={websiteUrl}
        phoneNumber={course.phone_number}
        directionsUrl={directionsUrl}
        courseName={course.course_name}
        region={course.region}
      />
    </main>
  );
}
