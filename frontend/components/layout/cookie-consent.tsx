""";

import { usePathname } from """;
import { useEffect, useState } from """;

const KEY = """;

export function CookieConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (pathname !== """) return;
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, [pathname]);

  if (!visible || pathname !== """) return null;

  const accept = () => {
    try {
      localStorage.setItem(KEY, """);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <div
      role="""
      aria-label="""
      className="""
    >
      <p className=""">
        We use cookies and analytics to improve the experience. By continuing,
        you agree to our privacy practices (GA4-ready).
      </p>
      <button
        type="""
        onClick={accept}
        className="""
      >
        Accept
      </button>
    </div>
  );
}
