import type { Metadata, Viewport } from "next";
import { RegisterProvider } from "@/components/RegisterModal";
import { CourseRegisterProvider } from "@/components/CourseRegisterModal";
import Motion from "@/components/Motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "AL Biology | Mostafa Khalifa",
  description:
    "Cambridge AS and A2 Biology with Mostafa Khalifa. On ground in our own classroom, or online. See the results.",
  keywords: [
    "A2 Biology",
    "AL Biology",
    "Cambridge Biology",
    "Mostafa Khalifa",
    "Biology notes",
    "A* Biology",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon-57x57.png", sizes: "57x57" },
      { url: "/apple-icon-60x60.png", sizes: "60x60" },
      { url: "/apple-icon-72x72.png", sizes: "72x72" },
      { url: "/apple-icon-76x76.png", sizes: "76x76" },
      { url: "/apple-icon-114x114.png", sizes: "114x114" },
      { url: "/apple-icon-120x120.png", sizes: "120x120" },
      { url: "/apple-icon-144x144.png", sizes: "144x144" },
      { url: "/apple-icon-152x152.png", sizes: "152x152" },
      { url: "/apple-icon-180x180.png", sizes: "180x180" },
    ],
  },
  other: {
    "msapplication-TileColor": "#ffffff",
    "msapplication-TileImage": "/ms-icon-144x144.png",
  },
  metadataBase: new URL("https://mostafakhalifabio.vercel.app"),
  openGraph: {
    title: "AL Biology | Mostafa Khalifa",
    description:
      "Unlock your A* in AL Biology. Register for June 2027.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fdf8f2", width: "device-width", initialScale: 1,
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('mo')" }} />
        {["caslon-400", "hand", "manrope"].map((f) => <link key={f} rel="preload" as="font" type="font/woff2" crossOrigin="" href={`/fonts/${f}.woff2`} />)}
      </head>
      <body>
        <RegisterProvider>
          <CourseRegisterProvider>{children}</CourseRegisterProvider>
        </RegisterProvider>
        <Motion />
      </body>
    </html>
  );
}
