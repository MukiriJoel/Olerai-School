import Link from "next/link";
import AdvertModal from "@/components/AdvertModal";
import CarouselAutoplay from "@/components/CarouselAutoplay";

// The root page sits beside the layout, so the "%s - Olerai Schools" template does not apply here.
export const metadata = { title: { absolute: "Home - Olerai Schools" } };

export default function HomePage() {
  return (
    <>
      <div className="container-fluid carousel-header px-0" style={{ height: "90vh" }}>
        <div id="carouselId" className="carousel slide" data-bs-ride="carousel">
          <ol className="carousel-indicators">
            <li data-bs-target="#carouselId" data-bs-slide-to="0" className="active"></li>
            <li data-bs-target="#carouselId" data-bs-slide-to="1"></li>
            <li data-bs-target="#carouselId" data-bs-slide-to="2"></li>
            <li data-bs-target="#carouselId" data-bs-slide-to="3"></li>
          </ol>
          <div className="carousel-inner" role="listbox">
            <div className="carousel-item active">
              <img src="/assets/img/osk/fountain.jpg" className="img-fluid" alt="Image" />
              <div className="carousel-caption">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <h4 data-aos-duration="900" data-aos-delay="800" className="text-white text-uppercase fw-bold mb-4 caption-first" style={{ letterSpacing: "3px" }}>
                    Serene Learning Environment
                  </h4>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/assets/img/headliner.jpg" className="img-fluid" alt="Image" />
              <div className="carousel-caption">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <h4 className="text-white text-uppercase fw-bold mb-4" style={{ letterSpacing: "3px" }}>
                    Shaping the future
                  </h4>
                  <p></p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/assets/img/jns_annex/MGD06851_compressed.jpg" className="img-fluid" alt="Image" />
              <div className="carousel-caption">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <h4 className="text-white text-uppercase fw-bold mb-4" style={{ letterSpacing: "3px" }}>
                    Learning Through Play
                  </h4>
                  <p></p>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <img src="/assets/img/osk/dm (14)_compressed.jpg" className="img-fluid" alt="Image" />
              <div className="carousel-caption">
                <div className="p-3" style={{ maxWidth: "900px" }}>
                  <h4 className="text-white text-uppercase fw-bold mb-4" style={{ letterSpacing: "3px" }}>
                    Clubs Activities
                  </h4>
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#carouselId" data-bs-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            {" "}
            <span className="visually-hidden">
              Previous
            </span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#carouselId" data-bs-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            {" "}
            <span className="visually-hidden">
              Next
            </span>
          </button>
        </div>
      </div>
      <div className="container-fluid about  py-1">
        <div className="container py-1">
          <div className="row g-5" style={{ maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
            <div className="col-xl-12">
              <div>
                <h1 className="mb-4">
                  About Olerai Schools
                </h1>
                <p className="fs-5 mb-4">
                  Olerai Schools derives its name from the ubiquitous Olerai (Acacia) tree that adorns the Ngong hills and the surrounding plains of Kajiado. Founded in 1984 Olerai Schools is a group of schools that consists of two campuses in Ongata Rongai and Kiserian covering Kindergarten to Junior School Education (Playgroup – Grade 10).
                  <br />
                  <br />
                  Olerai Schools has distinguished itself as a center of excellence with a strong track record of high performance. Today, our alumni can be found excelling in all key and emerging industries across the globe. Leveraging on 40 years of experience, Olerai Schools offers the competency based curriculum (CBC) and a conductive learning environment with a key focus on raising an all-round learner who makes a positive impact on society.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid donation pb-5">
        <div className="container pt-5" style={{ maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
          <div data-aos="fade-in" data-aos-duration="900" className="text-center mx-auto pb-5" style={{ maxWidth: "800px" }}>
            <h1 className="mb-0">
              Our Programs
            </h1>
          </div>
          <div className="row g-4">
            <div className="col-lg-6">
              <div data-aos="fade-up" className="donation-item">
                <img src="/assets/img/logo/cat4.jpg" className="img-fluid w-100" alt="Image" />
                <div className="donation-content d-flex flex-column">
                  <Link href="/programs#kindergarten" className="display-6 text-white">
                    Kindergarten
                  </Link>
                  <p className="text-white mb-4">
                    Our Kindergarten program lays the foundation for lifelong learning by creating a nurturing and stimulating environment.
                  </p>
                  <div className="donation-btn d-flex align-items-center justify-content-start">
                    <Link className="btn-hover-bg btn btn-primary text-white py-2 px-4" href="/programs#kindergarten">
                      {"Read More >"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div data-aos="fade-up" className="donation-item">
                <img src="/assets/img/lower primary.jpg" className="img-fluid w-100" alt="Image" />
                <div className="donation-content d-flex flex-column">
                  <Link href="/programs#primary" className="display-6 text-white">
                    Lower Primary
                  </Link>
                  <p className="text-white mb-4">
                    Our Primary School program builds on the foundational skills acquired in Kindergarten
                  </p>
                  <div className="donation-btn d-flex align-items-center justify-content-start">
                    <Link className="btn-hover-bg btn btn-primary text-white py-2 px-4" href="/programs#kindergarten">
                      {"Read More >"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div data-aos="fade-up" className="donation-item">
                <img src="/assets/img/upper primary.jpg" className="img-fluid w-100" alt="Image" />
                <div className="donation-content d-flex flex-column">
                  <Link href="/programs#primary" className=" display-6 text-white">
                    Upper Primary
                  </Link>
                  <p className="text-white mb-4">
                    We nurture young adolescents and prepare them for junior school
                  </p>
                  <div className="donation-btn d-flex align-items-center justify-content-start">
                    <Link className="btn-hover-bg btn btn-primary text-white py-2 px-4" href="/programs#kindergarten">
                      {"Read More >"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div data-aos="fade-up" className="donation-item">
                <img src="/assets/img/oj/MGD06926_compressed.jpg" className="img-fluid w-100" alt="Image" />
                <div className="donation-content d-flex flex-column">
                  <Link href="/programs#junior_school" className="display-6 text-white">
                    Junior and Senior School
                  </Link>
                  <p className="text-white mb-4">
                    Our Junior and Senior School program continues to build on the solid academic foundation established in Primary School.
                  </p>
                  <div className="donation-btn d-flex align-items-center justify-content-start">
                    <Link className="btn-hover-bg btn btn-primary text-white py-2 px-4" href="/programs#junior_school">
                      {"Read More >"}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div data-aos="fade-in" data-aos-duration="900" data-aos-delay="2000" className="col-12"></div>
          </div>
        </div>
      </div>
      <div className="container-fluid donation pb-5">
        <div className="text-center pb-5">
          <h1 className="text-dark text-lg fw-bold">
            The Olerai Experience
          </h1>
        </div>
        <div id="chooseDiv">
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Rich history of 40 years of exemplary performance
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Highly qualified and motivated staff
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Serene environment suitable for learning
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Spiritual growth through daily and weekly devotion programs
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}All round excellence anchored on emphasis on discipline
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}A well-balanced diet with emphasis on healthy eating
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Clubs activities tailored to tap each learner's potential
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Well-coordinated engagements that ensure open collaboration among learners, parents and teachers
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            {" "}Strong, reliable school transport network
          </p>
        </div>
      </div>
      <CarouselAutoplay target="#carouselId" />
      <AdvertModal />
    </>
  );
}
