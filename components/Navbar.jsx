"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { EMAIL, NAV_LINKS, SOCIAL_LINKS } from "@/lib/site";
import { getOrCreate, loadBootstrap } from "@/lib/bootstrap";

function isActive(pathname, item) {
  if (item.href === "/") return pathname === "/";
  const paths = [item.href, ...(item.children ?? []).map((c) => c.href.split("#")[0])];
  return paths.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

export default function Navbar() {
  const pathname = usePathname();

  // Collapse the mobile menu after navigating to another page.
  useEffect(() => {
    const menu = document.getElementById("navbarCollapse");
    if (!menu?.classList.contains("show")) return;
    loadBootstrap().then((bs) => getOrCreate(bs.Collapse, menu, { toggle: false }).hide());
  }, [pathname]);

  return (
    <div className="container-fluid fixed-top px-0">
      <div className="container px-0">
        <div className="topbar">
          <div className="row align-items-center justify-content-center">
            <div className="col-md-8">
              <div className="topbar-info d-flex flex-wrap">
                <a href={`mailto:${EMAIL}`} className="text-light me-4">
                  <i className="fas fa-envelope text-white me-2"></i>
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="col-md-4">
              <div className="topbar-icon d-flex align-items-center justify-content-end">
                {SOCIAL_LINKS.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="btn-square text-white me-2" aria-label={s.label}>
                    <i className={s.icon}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <nav className="navbar navbar-light bg-light navbar-expand-xl">
          <Link href="/" className="navbar-brand ms-3">
            <img className="img-fluid" width="100" src="/assets/img/logo/olerai_official_logo-removebg.png" alt="Olerai Schools logo" />
            <h1 className="text-info d-inline-flex display-5">Olerai Schools</h1>
          </Link>
          <button className="navbar-toggler py-2 px-3 me-3" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-label="Toggle navigation">
            <span className="fa fa-bars text-primary"></span>
          </button>
          <div className="collapse navbar-collapse bg-light" id="navbarCollapse">
            <div className="navbar-nav ms-auto">
              {NAV_LINKS.map((item) => {
                const active = isActive(pathname, item) ? " active" : "";
                if (!item.children) {
                  return (
                    <Link key={item.href} href={item.href} className={`nav-item nav-link${active}`}>
                      {item.label}
                    </Link>
                  );
                }
                return (
                  <div key={item.href} className="nav-item dropdown">
                    <a href={item.href} className={`nav-link dropdown-toggle${active}`} data-bs-toggle="dropdown">
                      {item.label}
                    </a>
                    <div className="dropdown-menu m-0 bg-secondary rounded-0">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="dropdown-item">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
