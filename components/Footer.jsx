"use client";

import { Fragment } from "react";
import Link from "next/link";
import { CONTACT_GROUPS } from "@/lib/site";
import { useContactModal } from "./ContactModal";

export default function Footer() {
  const { setContact } = useContactModal();

  return (
    <div className="container-fluid footer bg-dark text-body py-5">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-md-6 col-lg-6 col-xl-4">
            <div data-aos="fade-right" data-aos-duration="900" data-aos-delay="400" className="footer-item">
              <img className="img-fluid" width="150" src="/assets/img/logo/olerai official logo.png" alt="Olerai Schools logo" />
            </div>
          </div>
          <div className="col-md-6 col-lg-6 col-xl-4"></div>
          <div className="col-md-6 col-lg-6 col-xl-4">
            <div data-aos="fade-left" data-aos-duration="900" data-aos-delay="400" className="footer-item d-flex flex-column">
              <Link href="/contact">
                <h4 className="mb-4 text-white">Contact Us</h4>
              </Link>
              {CONTACT_GROUPS.map((group) => (
                <Fragment key={group.school}>
                  <Link href="/contact">
                    <h6 className="mb-4 text-primary">{group.school}</h6>
                  </Link>
                  <ul style={{ display: "grid" }}>
                    {group.contacts.map((c) => (
                      <a
                        key={c.phone}
                        href={`tel:${c.phone.replace(/\s/g, "")}`}
                        data-bs-toggle="modal"
                        data-bs-target="#contactModal"
                        onClick={(e) => {
                          e.preventDefault();
                          setContact(c);
                        }}
                      >
                        <i className="fas fa-angle-right me-2"></i> {c.label}
                      </a>
                    ))}
                  </ul>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-item d-flex text-white mt-10 justify-content-center">
          <p>Copyright © Olerai Schools {new Date().getFullYear()}</p>
        </div>
      </div>
    </div>
  );
}
