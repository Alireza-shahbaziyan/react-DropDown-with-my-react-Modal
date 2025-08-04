import { useEffect, useState } from "react";

export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      // SSR or unsupported browser
      return;
    }

    const query = `(max-width: ${breakpoint}px)`;
    const mediaQuery = window.matchMedia(query);

    // Initial check
    setIsMobile(mediaQuery.matches);

    // Handler with fallback for old browsers
    const handleChange = (e) => {
      setIsMobile(e.matches);
    };

    try {
      mediaQuery.addEventListener("change", handleChange);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
      // Fallback for Safari or older browsers
      mediaQuery.addListener(handleChange);
    }

    return () => {
      try {
        mediaQuery.removeEventListener("change", handleChange);
      } catch (e) {
        mediaQuery.removeListener(handleChange);
      }
    };
  }, [breakpoint]);

  return isMobile;
}
