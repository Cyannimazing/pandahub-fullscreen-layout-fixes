import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site.mjs";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  title: site.title,
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${ibmPlexMono.variable}`}>
      <body className="font-sans text-panda-ink bg-white selection:bg-panda-blue100 selection:text-panda-blueInk">
        {children}
      </body>
    </html>
  );
}
