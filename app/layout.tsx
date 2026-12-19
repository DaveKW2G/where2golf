import type { Metadata } from "next";
import Script from "next/script";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GuestPlayGolf",
  description: "Find where you can play golf as an independent guest.",
  openGraph: {
    title: "GuestPlayGolf",
    description: "Find where you can play golf as an independent guest.",
    url: "https://guestplaygolf.com",
    siteName: "GuestPlayGolf",
    images: [
      {
        url: "https://guestplaygolf.com/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GuestPlayGolf",
    description: "Find where you can play golf as an independent guest.",
    images: ["https://guestplaygolf.com/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0BXZGG66QS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'G-0BXZGG66QS');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "w8o6ovynio");
          `}
        </Script>

        {children}
        <footer className="gpg-site-footer border-t border-slate-200 bg-stone-100 px-4 py-5 text-slate-800">
          <nav aria-label="Footer" className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-medium">
            <Link href="/about" className="py-2 hover:underline">About</Link>
            <Link href="/contact" className="py-2 hover:underline">Contact</Link>
            <Link href="/contact#report-a-correction" className="py-2 hover:underline">Report a correction</Link>
          </nav>
        </footer>
      </body>
    </html>
  );
}