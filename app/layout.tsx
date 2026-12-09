import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";
import ThemeDock from "@/components/ThemeDock";
import EdgeHints from "@/components/EdgeHints";

const hand = Caveat({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL("https://apcodesphere.xyz"),
  title: "Precious Adedokun",
  description: "Chronicles and letterings from an exdeveloper. x.com/exdeveloper__",
  icons: {
    icon: "https://www.preciousadedokun.com.ng/icon.png",
  },
  openGraph: {
    title: "Precious Adedokun",
    description: "Chronicles and letterings from an exdeveloper. x.com/exdeveloper__",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Apply the saved theme before first paint so there is no flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('ap-mode')==='plain'){document.documentElement.dataset.mode='plain'}var c=localStorage.getItem('ap-page-bg');if(c){document.documentElement.style.setProperty('--page-bg',c)}}catch(e){}`,
          }}
        />
      </head>
      <body className={hand.variable}>
        <div className="paper-sheet">{children}</div>
        <ThemeDock />
        <EdgeHints />
      </body>
    </html>
  );
}
