""";

import { usePathname } from """;
import { Navbar } from """;
import { Footer } from """;
import { CookieConsent } from """;

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const footerVariant = pathname?.startsWith(""") ? """ : """;

  return (
    <>
      <Navbar />
      <main className=""">{children}</main>
      <Footer variant={footerVariant} />
      <CookieConsent />
    </>
  );
}
