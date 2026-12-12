"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import { loadBootstrap } from "@/lib/bootstrap";

// Starts the browser-only libraries the old pages loaded with <script> tags:
// Bootstrap (menus, modals, tabs), AOS (scroll animations) and Lightbox (image galleries).
export default function ClientScripts() {
  const pathname = usePathname();

  useEffect(() => {
    loadBootstrap();
    AOS.init();
    import("jquery").then(({ default: $ }) => {
      window.$ = window.jQuery = $;
      return import("lightbox2");
    });
  }, []);

  // Animate the newly rendered elements after moving to another page.
  useEffect(() => {
    AOS.refreshHard();
  }, [pathname]);

  return null;
}
