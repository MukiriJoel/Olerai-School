import { pageMetadata } from "@/lib/metadata";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Contact", path: "/contact/" });

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" />
      <div className="container-fluid bg-light py-5">
        <div className="container py-5" style={{ maxWidth: "1000px" }}>
          <div className="contact p-3">
            <div className="row g-4">
              <div className="col-xl-12">
                <div>
                  <div className="row g-4">
                    <div data-aos="fade-in" className="col-lg-6">
                      <div className="bg-white p-4">
                        <i className="fas fa-globe fa-2x text-primary mb-2"></i>
                        <h4>
                          Postal Address
                        </h4>
                        <p className="mb-0">
                          15601 Olerai Rd
                        </p>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-lg-6">
                      <div className="bg-white p-4">
                        <i className="fas fa-envelope fa-2x text-primary mb-2"></i>
                        <h4>
                          Mail Us
                        </h4>
                        <a className="mb-0">
                          info@oleraischools.sc.ke
                        </a>
                      </div>
                    </div>
                    <div className="col-lg-12" id="details">
                      <div data-aos="fade-in" className="bg-white p-4">
                        <i className="fa fa-phone-alt fa-2x text-primary mb-2"></i>
                        <h4>
                          Telephone
                        </h4>
                      </div>
                      <div className="row">
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Joliday Nursery School (Annex)
                            </h4>
                            <p className="mb-0">
                              +254 726 700697
                            </p>
                          </div>
                        </div>
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Joliday Nursery School (Main)
                            </h4>
                            <p className="mb-0">
                              +254 729 454624
                            </p>
                          </div>
                        </div>
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Olerai School Rongai (General Enquiries)
                            </h4>
                            <p className="mb-0">
                              +254 701 316040
                            </p>
                          </div>
                        </div>
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Olerai School Rongai (Accounts)
                            </h4>
                            <p className="mb-0">
                              +254 701 316042
                            </p>
                          </div>
                        </div>
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Olerai School Kiserian
                            </h4>
                            <p className="mb-0">
                              +254 768 469600
                            </p>
                          </div>
                        </div>
                        <div data-aos="fade-in" className="col-lg-6 p-2">
                          <div className="bg-white p-4">
                            <h4>
                              Olerai School Kiserian Kindergarten
                            </h4>
                            <p className="mb-0">
                              +254 746 981999
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-12 pt-3">
                <h1 data-aos="fade-in" className="mb-4">
                  Get in touch
                </h1>
                <p className="mb-4"></p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
