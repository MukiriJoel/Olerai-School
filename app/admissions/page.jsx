import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Admissions", path: "/admissions/" });

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader title="Admissions" />
      <div className="container-fluid bg-light py-5">
        <div className="container py-5">
          <div className="contact p-2">
            <div className="row g-4">
              <div className="col-xl-12 pt-4">
                <h1 data-aos="fade-in" className="mb-4">
                  Fee Structures
                </h1>
                <div>
                  <div className="row g-4">
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-1">
                        <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Olerai School Rongai - January 2026 Fees Structure.pdf">
                          Olerai School Rongai Fees Structure January 2026
                        </a>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-1">
                        <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Joliday Nursery School - January 2026 Fees Structure.pdf">
                          Joliday Nursery School Fees Structure January 2026
                        </a>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-1">
                        <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Olerai School Kiserian - January 2026 Fees Structure.pdf">
                          Olerai School Kiserian Fees Structure January 2026
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-12">
                <h1 data-aos="fade-in" className="mb-4">
                  Make an Enquiry
                </h1>
                <p className="mb-4">
                  Please fill in the below enquiry form and we shall reach out to you within 48 hours!
                </p>
                <iframe style={{ width: "100%", height: "920px", border: "none", borderRadius: "4px" }} src="https://forms.office.com/r/byPDm2UzJq"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
