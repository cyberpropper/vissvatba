import { useEffect } from "react";

export function useOpeningGate(isOpen: boolean, mainId: string): void {
  useEffect(() => {
    if (!isOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.overflow = previousOverflow;
        window.scrollTo({ top: 0, behavior: "auto" });
      };
    }

    const frame = requestAnimationFrame(() => {
      document.getElementById(mainId)?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [isOpen, mainId]);
}
