import type { Metadata } from "next";
import { Inter, Crimson_Text } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intimate Cards - A Conversation Game for Two",
  description: "A thoughtful card game that sparks meaningful conversations between two players. Draw cards, answer prompts, and connect deeper.",
  keywords: ["card game", "conversation", "couples game", "icebreaker", "relationship"],
  openGraph: {
    title: "Intimate Cards",
    description: "A conversation game for two",
    type: "website",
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
        className={`${inter.variable} ${crimsonText.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
