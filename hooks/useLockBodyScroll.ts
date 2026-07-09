import { useEffect } from "react";

export default function useLockBodyScroll(lock: boolean): void {
  useEffect(() => {
    if (!lock) return;

    const { overflow } = document.body.style;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [lock]);
}