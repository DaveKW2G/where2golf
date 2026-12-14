import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";

const siteUrl = "https://guestplaygolf.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "GuestPlayGolf | Find Courses & Plan Golf Trips",
  description:
    "Find visitor-friendly golf courses in Ireland, Switzerland and Portugal. Compare visitor access and green-fee information, then plan and share your golf trip.",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "GuestPlayGolf | Find Courses & Plan Golf Trips",
    description:
      "Find golf courses you can play, compare visitor access and green-fee information, and plan your golf trip.",
    url: siteUrl,
    siteName: "GuestPlayGolf",
    type: "website",
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
