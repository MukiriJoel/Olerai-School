import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "About Us", path: "/about/" });

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" />
      <div className="container-fluid gallery pt-5 px-0">
        <div id="history" className="text-center mx-auto pb-5" style={{ maxWidth: "1000px" }}>
          <div data-aos="fade-in">
            <h1 id="our_history" className="mb-4">
              Our History
            </h1>
          </div>
          <p data-aos="fade-up" className="mb-0 px-5" style={{ textAlign: "justify" }}>
            Olerai Schools derives its name from the ubiquitous Olerai (Acacia) tree that adorns the Ngong hills and the surrounding plains of Kajiado. Founded in 1984 Olerai Schools is a group of schools that consists of two campuses in Ongata Rongai and Kiserian covering Kindergarten to Senior School Education (Playgroup – Grade 12).
            <br />
            <br />
            Olerai Schools has distinguished itself as a center of excellence with a strong track record of high performance. Today, our alumni can be found excelling in all key and emerging industries across the globe. Leveraging on 40 years of experience, Olerai Schools offers the competency based curriculum (CBC) curriculum and a conductive learning environment with a key focus on raising an all-round learner who makes a positive impact on society.
          </p>
        </div>
        <div className="row" id="our_timeline">
          <div className="text-center py-2 " data-aos="fade-in">
            <h1 className="mb-4">
              Our Timeline
            </h1>
          </div>
          <ul className="timeline" data-aos="fade-up">
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-check"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    1984
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    Founded Joliday Nursery School
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-credit-card"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    1987
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    Grade 1 Begins at Joliday Nursery School
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-credit-card"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    1989
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    Admission of Grade 1 and Transition of Grade 2 and Grade 3 from Joliday Nursery School to Olerai School Rongai Site.
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-floppy-disk"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    1990
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First School Bus (KAB)
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-floppy-disk"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    1994
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First Kenya Certificate of Primary Education Class; School Ranked Position 40 Nationally
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-floppy-disk"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2003
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    Joliday Nursery School (Annex) Launched
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-thumbs-up"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2018
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First Admission at Olerai School Kiserian
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-thumbs-up"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2020
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First Admission at Olerai School Kiserian Kindergarten
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-thumbs-up"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2023
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First Junior School Admissions (Kiserian and Ongata Rongai Campuses)
                  </p>
                </div>
              </div>
            </li>
            <li className="timeline-inverted">
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-thumbs-up"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2024
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    Senior School (Work In Progress)
                  </p>
                </div>
              </div>
            </li>
            <li>
              <div className="timeline-badge">
                <i className="glyphicon glyphicon-thumbs-up"></i>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4 className="timeline-title">
                    2026
                  </h4>
                </div>
                <div className="timeline-body">
                  <p>
                    First Senior School Admissions (Kiserian and Ongata Rongai Campuses)
                  </p>
                </div>
              </div>
            </li>
          </ul>
          <div className="row g-0 pt-5">
            <div className="col-md-12">
              <div id="our_ethos" className="tab-content px-2 w-100" style={{ float: "right" }}>
                <div className="active tab-pane" role="tabpanel">
                  <div className="row">
                    <div data-aos="fade-in" className="text-center d-block">
                      <h1 className="ml-5">
                        Our Ethos
                      </h1>
                    </div>
                    <p data-aos="fade-in" className="my-4 px-5">
                      At Olerai Schools, our ethos is deeply rooted in our commitment to excellence, integrity and holistic development. We believe in fostering a nurturing environment where every child is encouraged to reach their full potential. Our guiding principles are:
                    </p>
                    <div data-aos="fade-up" className="col-lg-12 px-5 py-2">
                      <h5 className="text-uppercase text-dark">
                        1. Excellence in Education
                      </h5>
                      <p className="mb-4">
                        We strive for the highest standards in teaching and learning, ensuring that every child receives a robust, well-rounded education. Our Competency-Based Curriculum (CBC) is designed to cultivate critical thinking, creativity and problem-solving skills, preparing our learners for future success.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        2. Inclusivity and Respect
                      </h5>
                      <p className="mb-4">
                        We embrace diversity and promote an inclusive culture where every individual is respected and valued. Our community is one where differences are celebrated and all learners feel a sense of belonging.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        3. Holistic Development
                      </h5>
                      <p className="mb-4">
                        We are dedicated to the comprehensive development of our learners, encompassing physical, social, emotional and intellectual growth. Our programs and activities are designed to nurture well-rounded individuals who are confident, compassionate and capable.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        4. Parent-Teacher Partnership
                      </h5>
                      <p className="mb-4">
                        We believe in the power of community and actively involve parents and guardians in the educational journey. By fostering strong partnerships, we create a supportive network that enhances the learning experience.
                      </p>
                    </div>
                    <div data-aos="fade-up" className="col-lg-12 px-5">
                      <h5 className="text-uppercase text-dark">
                        5. Integrity and Accountability
                      </h5>
                      <p className="mb-4">
                        We uphold the highest standards of integrity and transparency in all our actions. Our commitment to ethical practices ensures a trustworthy and reliable environment for our learners, staff and parents.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        6. Innovation and Adaptability
                      </h5>
                      <p className="mb-4">
                        In a rapidly changing world, we prioritize innovation and adaptability. Our approach leverages emerging technologies and modern teaching methodologies to ensure our learners are well-equipped for the challenges of the future.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        7. Environmental Stewardship
                      </h5>
                      <p className="mb-4">
                        We instil a sense of responsibility towards the environment in our learners, encouraging sustainable practices and a deep appreciation for nature. Our programs promote environmental awareness and active participation in conservation efforts.
                      </p>
                      <h5 className="text-uppercase text-dark">
                        8. Personalized Learning
                      </h5>
                      <p className="mb-4">
                        Recognizing that every child is unique, we offer personalized learning experiences that cater to individual strengths, interests and needs. Our dedicated staff works closely with each student to support their personal and academic growth.
                      </p>
                    </div>
                    <p className="mb-4 px-5">
                      By embodying these principles, Olerai Schools creates a dynamic, supportive and enriching educational environment where every student can thrive and succeed.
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
