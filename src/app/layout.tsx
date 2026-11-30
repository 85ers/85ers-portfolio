import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const title = "85ers｜見えない仕組みを可視化する映像制作";
const description =
  "機構・製品・サービスの解説モーションと3DCG。After Effects／Blender。";

export const metadata: Metadata = {
  metadataBase: new URL("https://85ers.net"),
  alternates: { canonical: "/" },
  title,
  description,
  keywords: ["映像制作", "85ers", "EightyFivers", "モーショングラフィックス", "3DCG", "After Effects", "Blender"],
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://85ers.net",
    siteName: "85ers",
    locale: "ja_JP",
    images: [
      {
        url: "/og.png?v=2",
        width: 1200,
        height: 630,
        alt: "見えない仕組みを可視化する映像制作。横型ピロー包装機の3DCG（85ers／EIGHTYFIVERS）",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png?v=2"],
  },
};

// 検索結果のサイト名用（Google の WebSite 構造化データ）
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "85ers",
  alternateName: "EightyFivers",
  url: "https://85ers.net/",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${inter.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
