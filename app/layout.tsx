import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";

const hand = Caveat({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-hand" });

export const metadata: Metadata = {
  title: "Precious Adedokun",
  description: "Portfolio of Precious Adedokun",
  icons: {
    icon: "https://www.preciousadedokun.com.ng/icon.png",
  },
  openGraph: {
    title: "Precious Adedokun",
    description: "Portfolio of Precious Adedokun",
    images: [
      {
        url: "https://apcodesphere.xyz/image.png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={hand.variable}>
        <div className="paper-sheet">{children}</div>
        <a
          href="https://myhappr.com/apcodesphere"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg z-50"
        >
          <img
            src="https://myhappr.com/icons/myhappr-icon-transparent.png"
            alt="Support Me"
            className="w-14 h-14"
          />
        </a>
      </body>
    </html>
  );
}
