"use client";

import { useEffect } from "react";
import { getOrCreate, loadBootstrap } from "@/lib/bootstrap";

// Bootstrap only auto-starts `data-bs-ride` carousels on the first page load,
// so start it explicitly (this also covers arriving here from another page).
export default function CarouselAutoplay({ target }) {
  useEffect(() => {
    let carousel;
    loadBootstrap().then((bs) => {
      const el = document.querySelector(target);
      if (el) {
        carousel = getOrCreate(bs.Carousel, el);
        carousel.cycle();
      }
    });
    return () => carousel?.dispose();
  }, [target]);

  return null;
}
