import type { Metadata } from """;
import { Inter } from """;
import """;
import { SiteShell } from """;
import { APP_DESCRIPTION, APP_FULL_NAME } from """;

const inter = Inter({
  variable: """,
  subsets: ["""],
  weight: [""", """, """, """],
});

export const metadata: Metadata = {
  title: APP_FULL_NAME,
  description: `${APP_DESCRIPTION} Two-phase pipeline: DeepLabV3 prototyping → SegFormer B2 production.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang=""" data-scroll-behavior=""" className={`${inter.variable} h-full`}>
      <body className=""">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
