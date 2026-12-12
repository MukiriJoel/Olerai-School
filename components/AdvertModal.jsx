"use client";

import { useEffect } from "react";
import { getOrCreate, loadBootstrap } from "@/lib/bootstrap";

// Pop-up poster shown on the home page one second after it loads.
// To change the advert, replace the image below.
const POSTER = "/assets/img/Olerai Schools 2026 Admission Poster JPEG_compressed.jpg";

export default function AdvertModal() {
  useEffect(() => {
    let modal;
    const timer = setTimeout(async () => {
      const bs = await loadBootstrap();
      const el = document.getElementById("advertModal");
      if (el) {
        modal = getOrCreate(bs.Modal, el);
        modal.show();
      }
    }, 1000);
    return () => {
      clearTimeout(timer);
      modal?.hide();
    };
  }, []);

  return (
    <div className="modal fade" role="dialog" id="advertModal" tabIndex="-1" aria-hidden="true" onContextMenu={(e) => e.preventDefault()}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content mx-auto">
          <div className="modal-header p-2 text-uppercase text-white" style={{ backgroundColor: "transparent" }}>
            <h5 className="modal-title fw-bold"></h5>
            <button className="btn btn-danger" data-bs-dismiss="modal">
              X
            </button>
          </div>
          <div className="modal-body p-0 mx-auto w-100">
            <div className="row g-0 align-items-center">
              <div className="col-12 col-lg-12 text-center p-0">
                <img src={POSTER} className="img-fluid w-100 h-auto" style={{ maxHeight: "80vh", objectFit: "contain" }} alt="Olerai Schools 2026 admissions poster" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
