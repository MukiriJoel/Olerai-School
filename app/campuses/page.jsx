import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Campuses", path: "/campuses/" });

export default function CampusesPage() {
  return (
    <>
      <PageHeader title="Our Campuses" />
      <div className="container-fluid gallery pb-5 px-0 bg-light">
        <div data-aos="fade-in" data-aos-duration="900" data-aos-delay="400" className="text-center mx-auto pb-5" style={{ maxWidth: "800px" }}></div>
        <div className="row g-0" style={{ maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
          <div className="col-md-12">
            <div className="tab-content px-2 active w-100" style={{ float: "right" }}>
              <div id="jns" className="tab-pane active  pt-4" role="tabpanel">
                <div className="text-left mx-auto mb-4 mt-2">
                  <h2 className="text-uppercase mb-3">
                    Joliday Nursery School
                  </h2>
                  <p className="mb-0 text-start text-dark">
                    Joliday Nursery School is conveniently found within Ongata Rongai town and accessible from Magadi Road.
                    <br />
                    <br />
                    Joliday Nursery School currently has two campuses within 200 meters of each other
                  </p>
                  <br />
                  <ul className="text-left text-dark">
                    <li className="text-left">
                      <p>
                        Joliday Nursery School Annex is located opposite Maasai Mall and houses Play Group One (2 - 3 years), Play Group Two (3 - 4 years) and the Pre-Primary One class (4 - 5 years)
                      </p>
                    </li>
                    <li>
                      <p>
                        Joliday Nursery School is located opposite Maiyan Mall and currently accommodates the Pre-Primary Two class (5 – 6 years)
                      </p>
                    </li>
                  </ul>
                  <p className="text-dark">
                    At both locations our facilities are welcoming with small class sizes and facilities equipped with age-appropriate amenities. We have a convenient transport system which offers a door-to-door service on majority of our routes. We provide well-balanced teatime and lunch meals.
                  </p>
                </div>
                <div data-aos="fade-left" className="row">
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/jns/IMG_4067_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns/IMG_4067_compressed.jpg" data-lightbox="gallery-2" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/jns/IMG_4051_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns/IMG_4051_compressed.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/jns/MGD06807_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns/MGD06807_compressed.jpg" data-lightbox="gallery-2" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/jns_annex/MGD06824_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns_annex/MGD06824_compressed.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/jns/565_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns/565_compressed.jpg" data-lightbox="gallery-2" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/jns/MGD06842_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/jns/MGD06842_compressed.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="row" style={{ paddingLeft: "1.25rem", paddingRight: "0" }}>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-3">
                        <h4>
                          Fee Structure
                        </h4>
                        <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Joliday Nursery School - January 2026 Fees Structure.pdf">
                          Joliday Nursery School Fees Structure January 2026
                        </a>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-6 p-2">
                      <div className="bg-white p-4 my-3">
                        <h4>
                          Joliday Nursery School (Annex)
                        </h4>
                        <p className="mb-0">
                          +254 726 700697
                        </p>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-6 p-2">
                      <div className="bg-white p-4 my-3">
                        <h4>
                          Joliday Nursery School (Main)
                        </h4>
                        <p className="mb-0">
                          +254 729 454624
                        </p>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-3">
                        <div className="pb-3" style={{ display: "inline-flex", gap: "10px" }}>
                          <i className="fa fa-map-marker fa-2x text-primary mb-2"></i>
                          <h4 className="ml-4">
                            Joliday Nursery School (Annex) Location
                          </h4>
                        </div>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3988.6339957107207!2d36.76172!3d-1.39607!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f05e916f64a29%3A0xeea063e31cd6ae16!2sJoliday%20Nursery%20School%20-%20Annex!5e0!3m2!1sen!2ske!4v1728372684131!5m2!1sen!2ske" width="100%" height="450" style={{ border: "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-3">
                        <div className="pb-3" style={{ display: "inline-flex", gap: "10px" }}>
                          <i className="fa fa-map-marker fa-2x text-primary mb-2"></i>
                          <h4 className="ml-4">
                            Joliday Nursery School (Main) Location
                          </h4>
                        </div>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.6380417976357!2d36.76242797496585!3d-1.3936830985931499!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMjMnMzcuMyJTIDM2wrA0NSc1NC4wIkU!5e0!3m2!1sen!2ske!4v1728376598190!5m2!1sen!2ske" width="100%" height="450" style={{ border: "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div id="osr" className="tab-pane active pt-4" role="tabpanel">
                <div className="text-left mx-auto mb-4 mt-2">
                  <h2 className="text-uppercase mb-3">
                    Olerai School Rongai
                  </h2>
                  <p className="mb-0 text-start text-dark">
                    Established in 1989, Olerai School Rongai started as Olerai Primary School and has now transitioned to Olerai School Rongai with the launching of our Junior School wing in January 2023.
                    <br />
                    <br />
                    Olerai School Rongai is located along Olerai Road off Magadi Road. We are a mixed-day school, currently housing Grade 1 to Grade 9 (Expanding to Senior School - Grade 10 to Grade 12 in January 2026).
                    <br />
                    <br />
                    We prioritize our learners' health through nutritious, farm-to-table meals. Using steam cooking technology, we preserve nutrients while minimizing unhealthy fats. Our clean energy kitchen and school farm provide fresh, traceable ingredients while our on-site bakery delivers wholesome bread and pastries, ensuring a balanced diet that supports physical and mental development
                  </p>
                </div>
                <div data-aos="fade-left" className="row">
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/ops_rongai/IMG_4083_2_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/ops_rongai/IMG_4083_2_compressed.jpg" data-lightbox="gallery-2" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/ops_rongai/IMG_4096_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/ops_rongai/IMG_4096_compressed.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/oj/97_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/oj/97_compressed.jpg" data-lightbox="gallery-1" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/oj/MGD06922_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/oj/MGD06922_compressed.jpg" data-lightbox="gallery-1" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/Commercial Kitchen.jpeg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/Commercial Kitchen.jpeg" data-lightbox="gallery-4" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/oj/MGD07562_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/oj/MGD07562_compressed.jpg" data-lightbox="gallery-5" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-2 row">
                  <div data-aos="fade-in" className="col-12 p-2">
                    <div className="bg-white p-4 my-3">
                      <h4>
                        Fee Structure
                      </h4>
                      <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Olerai School Rongai - January 2026 Fees Structure.pdf">
                        Olerai School Rongai Fees Structure January 2026
                      </a>
                    </div>
                  </div>
                  <div data-aos="fade-in" className="col-6 p-2">
                    <div className="bg-white p-4 my-2">
                      <h4>
                        General Enquiries
                      </h4>
                      <p className="mb-0">
                        +254 701 316040
                      </p>
                    </div>
                  </div>
                  <div data-aos="fade-in" className="col-6 p-2">
                    <div className="bg-white p-4 my-2">
                      <h4>
                        Accounts Office
                      </h4>
                      <p className="mb-0">
                        +254 701 316042
                      </p>
                    </div>
                  </div>
                  <div data-aos="fade-in" className="col-12 p-2">
                    <div className="bg-white p-4 my-3">
                      <div className="pb-3" style={{ display: "inline-flex", gap: "10px" }}>
                        <i className="fa fa-map-marker fa-2x text-primary mb-2"></i>
                        <h4 className="ml-4">
                          Olerai School Rongai Location
                        </h4>
                      </div>
                      <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3988.623893067691!2d36.74060217496587!3d-1.4020120985847526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMcKwMjQnMDcuMiJTIDM2wrA0NCczNS40IkU!5e0!3m2!1sen!2ske!4v1728373740303!5m2!1sen!2ske" width="100%" height="450" style={{ border: "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                  </div>
                </div>
              </div>
              <div id="osk" className="tab-pane active pt-4" role="tabpanel">
                <div className="text-left mx-auto mb-4 mt-2">
                  <h2 className="text-uppercase mb-3">
                    Olerai School Kiserian
                  </h2>
                  <p className="mb-0 text-start text-dark">
                    Olerai School Kiserian is a mixed, day and boarding school offering the Competency Based Curriculum (Kindergarten level to Grade 9) expanding to Senior School - Grade 10 to Grade 12 in January 2026. Our boarding school program is available from Grade 4 to Grade 9.
                    <br />
                    <br />
                    We are located off Pipeline road, along Olchoro Onyorre Road, approximately 7km from Kiserian town.
                    <br />
                    <br />
                    Olerai School Kiserian opened in May 2018 offering a serene, spacious, modern and academically conducive environment for learners to pursue their academic goals and explore their talents whilst nurturing their social and spiritual needs.
                  </p>
                </div>
                <div data-aos="fade-left" className="row">
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/osk/fountain.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/osk/fountain.jpg" data-lightbox="gallery-2" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/cabbage_girl.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/cabbage_girl.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/ops_rongai/Boys Dormitory Image_2.jpeg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/ops_rongai/Boys Dormitory Image_2.jpeg" data-lightbox="gallery-1" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/oj/MGD06923_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/oj/MGD06923_compressed.jpg" data-lightbox="gallery-3" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div className="gallery-item">
                      <img src="/assets/img/ops_rongai/dm_(93)_2_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/ops_rongai/dm_(93)_2_compressed.jpg" data-lightbox="gallery-4" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                    <div className="gallery-item">
                      <img src="/assets/img/osk/dm (24)_compressed.jpg" className="img-fluid w-100" alt="" />
                      <div className="search-icon">
                        <a href="/assets/img/osk/dm (24)_compressed.jpg" data-lightbox="gallery-5" className="my-auto">
                          <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                        </a>
                      </div>
                      <div className="gallery-content">
                        <div className="gallery-inner"></div>
                      </div>
                    </div>
                  </div>
                  <div className="row" style={{ paddingLeft: "1.25rem", paddingRight: "0" }}>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-3">
                        <h4>
                          Fee Structure
                        </h4>
                        <a className="fw-bold text-decoration-underline text-dark" target="_blank" href="/assets/pdf/Olerai School Kiserian - January 2026 Fees Structure.pdf">
                          Olerai School Kiserian Fees Structure January 2026
                        </a>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-6 p-2">
                      <div className="bg-white p-4">
                        <h4>
                          Olerai School Kiserian
                        </h4>
                        <p className="mb-0">
                          +254 768 469600
                        </p>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-6 p-2">
                      <div className="bg-white p-4">
                        <h4>
                          Olerai School Kiserian Kindergarten
                        </h4>
                        <p className="mb-0">
                          +254 746 981999
                        </p>
                      </div>
                    </div>
                    <div data-aos="fade-in" className="col-12 p-2">
                      <div className="bg-white p-4 my-3">
                        <div className="pb-3" style={{ display: "inline-flex", gap: "10px" }}>
                          <i className="fa fa-map-marker fa-2x text-primary mb-2"></i>
                          <h4 className="ml-4">
                            Olerai School Kiserian Location
                          </h4>
                        </div>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.480059729498!2d36.705097599999995!3d-1.484033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182fa9f2eb90df65%3A0xb276c4b5a23a5d51!2sOlerai%20Boarding%20Secondary%20School!5e0!3m2!1sen!2ske!4v1728373660875!5m2!1sen!2ske" width="100%" height="450" style={{ border: "0" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
