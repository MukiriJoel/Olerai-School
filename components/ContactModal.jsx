"use client";

import { createContext, useContext, useState } from "react";
import { EMAIL } from "@/lib/site";

const ContactContext = createContext({ contact: null, setContact: () => {} });

export function useContactModal() {
  return useContext(ContactContext);
}

// Wraps the site so the footer can tell the modal which number to show.
export function ContactProvider({ children }) {
  const [contact, setContact] = useState(null);
  return <ContactContext.Provider value={{ contact, setContact }}>{children}</ContactContext.Provider>;
}

export default function ContactModal() {
  const { contact } = useContactModal();
  return (
    <div className="modal fade" role="dialog" id="contactModal" tabIndex="-1" aria-hidden="true" onContextMenu={(e) => e.preventDefault()}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header text-center text-uppercase text-white">
            <h5 className="modal-title" style={{ fontWeight: "bold" }}>
              {contact?.label}
            </h5>
            <button className="btn btn-danger" data-bs-dismiss="modal">
              X
            </button>
          </div>
          <div className="modal-body">
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="bg-white p-4">
                  <i className="fas fa-envelope fa-2x text-primary mb-2"></i>
                  <h4>Mail Us</h4>
                  <a className="mb-0">{EMAIL}</a>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="bg-white p-4">
                  <i className="fa fa-phone-alt fa-2x text-primary mb-2"></i>
                  <h4>Telephone</h4>
                  <p className="mb-0">{contact?.phone}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
