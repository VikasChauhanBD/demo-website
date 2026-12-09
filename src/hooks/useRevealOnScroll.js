import { useEffect, useRef } from "react";

export function useRevealOnScroll() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver) return;

    const targets = pageRef.current.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio < 0.15) continue;
        target.dataset.reveal = "visible";
        observer.unobserve(target);
      }
    }, { threshold: 0.15 });

    for (const target of targets) {
      target.dataset.reveal = "pending";
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) target.dataset.reveal = "";
    };
  }, []);

  return pageRef;
}
