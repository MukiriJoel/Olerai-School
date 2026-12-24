import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Programs", path: "/programs/" });

export default function ProgramsPage() {
  return (
    <>
      <PageHeader title="Our Programs" />
      <div className="container-fluid gallery px-0">
        <div id="tab-4" className="tab-pane py-5 px-3" role="tabpanel">
          <div className="row" style={{ maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
            <div className="col-lg-12">
              <p className="my-4 text-dark">
                At Olerai School, we are committed to providing a comprehensive and enriching educational experience for all our students. Our academic programs are designed to cater to different stages of development, ensuring that each child receives the appropriate support and challenges to foster their growth and learning.
              </p>
              <div className="col-lg-12 py-2">
                <div id="kindergarten" data-aos="fade-up">
                  <h5 className="text-uppercase text-dark">
                    Kindergarten
                  </h5>
                  <div className="row g-4 py-0">
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/jns/MGD06842_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/kinder/MGD06999_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/kinder/MGD07024_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/jns_annex/IMG_4056_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                  </div>
                  <p className="my-4 text-dark">
                    At Olerai Schools, we are dedicated to creating a comprehensive educational environment where every learner can thrive academically, socially and emotionally. Our curriculum is designed to be engaging, inclusive and adaptable to the needs of each learner, ensuring they are well-prepared for their future academic and personal endeavours
                  </p>
                  <div className="px-4 py-1 text-left justify-content-center">
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Early Literacy:{" "}
                      </span>
                      Introduction to reading and writing through engaging activities
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Numeracy:{" "}
                      </span>
                      Basic math concepts taught through hands-on experiences and interactive play
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Social Skills:{" "}
                      </span>
                      Emphasis on cooperation, sharing and effective communication
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Creative Expression:{" "}
                      </span>
                      Emphasis on cooperation, sharing and effective communication
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Physical development:{" "}
                      </span>
                      Activities that promote motor skills and overall health
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Emotional Growth:{" "}
                      </span>
                      Support for emotional well-being and self-confidence
                    </p>
                  </div>
                </div>
                <div id="primary" data-aos="fade-up">
                  <h5 className="mt-4 text-uppercase text-dark">
                    Primary School
                  </h5>
                  <div className="row g-4 py-0">
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/happy girls.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/ops_rongai/dm_(93)_2_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/ops_rongai/MGD06887_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/ops_rongai/MGD06879_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                  </div>
                  <p className="my-4 text-dark">
                    Our Primary School program builds on the foundational skills acquired in Kindergarten, providing a structured and engaging curriculum that promotes academic excellence and personal growth. We offer the Competency-Based Curriculum (CBC), which emphasizes:
                  </p>
                  <div className="px-4 py-1 text-left justify-content-center">
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Core Subjects:{" "}
                      </span>
                      Comprehensive instruction in mathematics, science, language arts and social studies
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Holistic Development:{" "}
                      </span>
                      Integration of physical education, arts and moral education
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Critical Thinking:{" "}
                      </span>
                      Encouragement of analytical and problem-solving skills through inquiry-based learning
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Technology Integration:{" "}
                      </span>
                      Use of technology to enhance learning and digital literacy
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Character Education:{" "}
                      </span>
                      Development of integrity, respect and responsibility
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Extracurricular Engagement:{" "}
                      </span>
                      Opportunities to participate in various extracurricular activities to complement academic learning
                    </p>
                  </div>
                </div>
                <div id="junior_school" data-aos="fade-up">
                  <h5 className="mt-4 text-uppercase text-dark">
                    Junior School
                  </h5>
                  <div className="row g-4 py-0">
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/IMG_4145_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/IMG_4155_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/MGD06929_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/osk/dm (29).jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                  </div>
                  <p className="my-4 text-dark">
                    Our Junior School program continues to build on the solid academic foundation established in Primary School, preparing students for the next stage of their educational journey. The program focuses on:
                  </p>
                  <div className="px-4 py-1 text-left justify-content-center">
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Advanced Curriculum:{" "}
                      </span>
                      Rigorous instruction in core subjects, aligning with national educational standards.
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Specialized Subjects:{" "}
                      </span>
                      Introduction to biology, chemistry, physics and geography
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Skill Development:{" "}
                      </span>
                      Emphasis on critical thinking, research skills and independent learning
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Leadership Opportunities:{" "}
                      </span>
                      Development of leadership skills through student council, Clubs and community service projects
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Career Guidance:{" "}
                      </span>
                      Exposure to various career paths and guidance to help students make informed decisions about their future
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Personal Growth:{" "}
                      </span>
                      Support for emotional and social development through counselling and mentorship programs
                    </p>
                  </div>
                </div>
                <div id="junior_school" data-aos="fade-up">
                  <h5 className="mt-4 text-uppercase text-dark">
                    Senior School
                  </h5>
                  <div className="row g-4 py-0">
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/IMG_4145_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/IMG_4155_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/oj/MGD06929_compressed.jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                    <div className="col-md-6 col-lg-6">
                      <div className="volunteer-img">
                        <img src="/assets/img/osk/dm (29).jpg" className="img-fluid w-100" alt="Image" />
                        <div className="volunteer-title"></div>
                      </div>
                    </div>
                  </div>
                  <p className="my-4 text-dark">
                    Our Senior School program is available in both our campuses - Olerai School Kiserian and Olerai School Rongai. This program will offer advanced learning opportunities and builds on the strong foundation from our Junior School. We offer the three pathways as below:
                  </p>
                  <div className="px-4 py-1 text-left justify-content-center">
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        STEM (Science, Technology, Engineering, and Mathematics):{" "}
                      </span>
                      This pathway is for learners interested in careers in science, technology, engineering and mathematics.
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Social Sciences:{" "}
                      </span>
                      This pathway focuses on humanities, languages and business studies
                    </p>
                    <p className="text-dark mb-1">
                      <i className=" fa fa-check text-primary me-2"></i>
                      {" "}
                      <span className="fw-bold">
                        Arts and Sports Science: :{" "}
                      </span>
                      {" "}This pathway is for learners with an interest in creative arts, performing arts, and sports.
                    </p>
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
