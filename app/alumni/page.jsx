import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Alumni", path: "/alumni/" });

export default function AlumniPage() {
  return (
    <>
      <PageHeader title="Alumni" />
      <div className="container-fluid gallery pt-5 px-0">
        <div id="history" className="text-center mx-auto pb-5" style={{ paddingLeft: "6%", paddingRight: "6%", justifyContent: "center" }}>
          <div data-aos="fade-in">
            <h1 className="mb-4 text-lg fw-bold">
              Welcome to the Olerai Schools Alumni Community
            </h1>
          </div>
          <p data-aos="fade-up" className="text-dark mb-0 px-5">
            At Olerai Schools, our legacy goes beyond the classroom. Our alumni network is a vibrant and inspiring community of individuals who have carried the values, skills and knowledge acquired here into their careers, making meaningful impacts across various industries worldwide. Whether it's in business, the arts, technology, or community leadership, Olerai alumni continue to shape the world, uphold our values and inspire future generations of learners.
          </p>
        </div>
        <div data-aos="fade-up" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid" }}>
          <h1 className="text-lg fw-bold my-3">
            Why Stay Connected?
          </h1>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Network:{" "}
            </span>
            {" "}Build professional and personal relationships with fellow alumni across different industries and regions
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Mentorship:{" "}
            </span>
            {" "}Guide and inspire current learners through career talks, workshops and one-on-one mentorship opportunities
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Collaborate:{" "}
            </span>
            {" "}Engage in special projects, community service and school events to give back and contribute to the growth of Olerai Schools
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Stay Updated:{" "}
            </span>
            {" "}Receive regular updates on school events, alumni success stories and opportunities to get involved
          </p>
        </div>
        <div data-aos="fade-up" id="involved" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid" }}>
          <h1 className="text-lg fw-bold my-3">
            Get Involved
          </h1>
          <p className="text-dark">
            There are many ways to stay involved with Olerai Schools:
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Join the Alumni Association :{" "}
            </span>
            {" "}to stay connected with former classmates and the school
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Share your story :{" "}
            </span>
            {" "}and inspire others by showcasing your achievements
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Participate in school events :{" "}
            </span>
            {" "}such as Career Days, workshops and mentorship programs
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Contribute to scholarships and fundraising efforts :{" "}
            </span>
            {" "}to help current learners have the same excellent education you received
          </p>
        </div>
        <div data-aos="fade-up" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
          <h1 className="text-lg fw-bold my-3">
            Stay Connected
          </h1>
          <p className="text-dark  text-center">
            We encourage all alumni to keep in touch, whether it’s through our alumni events, newsletters, or social media platforms. If you haven’t already, join our Olerai Schools Alumni Network today and stay connected to your alma mater!
          </p>
          <p className="text-dark text-center">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Follow us on social media:{" "}
            </span>
            <br />
            <a target="_blank" href="https://www.facebook.com/oleraischools">
              Facebook
            </a>
            {" "}|{" "}
            <a target="_blank" href="https://www.instagram.com/olerai_schools">
              Instagram
            </a>
            {" "}|{" "}
            <a target="_blank" href="https://www.linkedin.com/company/olerai-schools/?originalSubdomain=ke">
              LinkedIn
            </a>
          </p>
        </div>
        <div data-aos="fade-up" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
          <h1 className="text-lg fw-bold my-3">
            Contact Us
          </h1>
          <p className="text-dark">
            If you're an alumnus looking to get involved or update your contact information, please reach out below
          </p>
          <iframe style={{ width: "100%", height: "920px", border: "none", borderRadius: "4px" }} src="https://forms.office.com/r/00NCjc417B"></iframe>
        </div>
        <div id="career_day" data-aos="fade-up" className="row" style={{ paddingLeft: "10%", paddingRight: "10%" }}>
          <div className="py-3" style={{ textAlign: "center" }}>
            <h3 className="text-uppercase text-dark">
              Career day highlights - July 2024
            </h3>
          </div>
          <div className="col-lg-6">
            <div className="gallery-item">
              <img src="/assets/img/career-day/MGD09662.jpg" className="img-fluid w-100" alt="" />
              <div className="search-icon">
                <a href="/assets/img/career-day/MGD09662.jpg" data-lightbox="gallery-3" className="my-auto">
                  <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                </a>
              </div>
              <div className="gallery-content">
                <div className="gallery-inner pb-5"></div>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/img/career-day/MGD09671.jpg" className="img-fluid w-100" alt="" />
              <div className="search-icon">
                <a href="/assets/img/career-day/MGD09671.jpg" data-lightbox="gallery-3" className="my-auto">
                  <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                </a>
              </div>
              <div className="gallery-content">
                <div className="gallery-inner pb-5"></div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="gallery-item">
              <img src="/assets/img/career-day/MGD09679.jpg" className="img-fluid w-100" alt="" />
              <div className="search-icon">
                <a href="/assets/img/career-day/MGD09679.jpg" data-lightbox="gallery-1" className="my-auto">
                  <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                </a>
              </div>
              <div className="gallery-content">
                <div className="gallery-inner pb-5"></div>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/assets/img/career-day/MGD09702.jpg" className="img-fluid w-100" alt="" />
              <div className="search-icon">
                <a href="/assets/img/career-day/MGD09702.jpg" data-lightbox="gallery-4" className="my-auto">
                  <i className="fas fa-search-plus btn-hover-color bg-white text-primary p-3"></i>
                </a>
              </div>
              <div className="gallery-content">
                <div className="gallery-inner pb-5"></div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div style={{ textAlign: "center" }} className="my-2">
              <div className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%" }}>
                <p className="text-dark">
                  Our alumni are our greatest ambassadors, leading successful careers and making a difference in their communities. Here are just a few examples of alumni achievements:
                </p>
                <p className="text-dark">
                  <i className=" fa fa-check text-primary me-2"></i>
                  <span className="fw-bold">
                    Keziah Kabutu (Class of 2001):{" "}
                  </span>
                  {" "}Head of Marketing at Sarit Centre, Keziah emphasizes the importance of community service, attention to detail and building a strong personal brand. Her career journey is a testament to her belief in giving back and pushing boundaries
                </p>
                <p className="text-dark">
                  <i className=" fa fa-check text-primary me-2"></i>
                  <span className="fw-bold">
                    Nakhumicha Masinde (Class of 2005):{" "}
                  </span>
                  {" "}Project Manager at Access Bank, Nakhumicha shared her valuable insight during our inaugural Career Day: "When you realize you're the smartest person in the room, it’s time to find another room." Her words continue to inspire our learners to seek growth and new challenges
                </p>
                <p className="text-dark">
                  <i className=" fa fa-check text-primary me-2"></i>
                  <span className="fw-bold">
                    Ernest Mutisya Kithome (Class of 2000): :{" "}
                  </span>
                  {" "}Now an accomplished engineer, Ernest attributes much of his success to the networks he formed during his time at Olerai, urging learners to "forge strong relationships with classmates" as they will be crucial in their future careers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
