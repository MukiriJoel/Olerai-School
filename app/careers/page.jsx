import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Staff", path: "/careers/" });

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Staff" />
      <div className="container-fluid gallery pt-5 px-0">
        <div id="staff" className="text-center mx-auto pb-5" style={{ maxWidth: "1000px" }}>
          <div data-aos="fade-in" data-aos-duration="900">
            <h1 className="mb-4">
              Join the Olerai Schools Family
            </h1>
          </div>
          <p data-aos="fade-up" data-aos-duration="900" data-aos-delay="800" className="text-dark mb-0 px-5">
            At Olerai Schools, our staff are the heart of our vibrant and dynamic learning community. We are committed to creating an environment where our teachers, administrators and support staff can grow professionally while making a meaningful impact on the lives of our learners. Olerai Schools offers an engaging, supportive and innovative workplace that fosters collaboration, creativity and continuous development.
          </p>
        </div>
        <div data-aos="fade-up" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginLeft: "auto", marginRight: "auto" }}>
          <h1 className="text-lg fw-bold my-4">
            Why Work at Olerai Schools?
          </h1>
          <p className="text-dark">
            Choosing to be part of the Olerai Schools staff means joining a team dedicated to providing high-quality education in an inclusive and inspiring environment. Here are some of the key reasons why Olerai Schools is an attractive place to build your career:
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Professional Development:{" "}
            </span>
            {" "}We believe that our staff should never stop learning. Olerai Schools offers continuous professional development opportunities through workshops, training programs and mentorship. Our educators are encouraged to stay ahead of educational trends, equipping them with the latest skills and knowledge to enhance their teaching methods.
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Collaborative Culture:{" "}
            </span>
            {" "}We foster a culture of collaboration where staff work together to create the best learning experiences for our learners. Teachers and staff from different departments are encouraged to share ideas, best practices and innovative strategies to ensure we are delivering top-quality education.
          </p>
          <p className="text-dark">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Work-Life Balance:{" "}
            </span>
            {" "}We understand the importance of maintaining a healthy work-life balance. Our staff enjoy flexible working conditions that allow them to excel professionally while having the time to recharge and focus on personal well-being.
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Innovative Learning Environment:{" "}
            </span>
            {" "}Olerai Schools embraces technology and innovative teaching methods to enhance both the learning and working environment. From integrating technology into the classroom to using modern educational tools, we empower our staff to stay at the cutting edge of education.
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Supportive Leadership:{" "}
            </span>
            {" "}Our leadership team is committed to the growth and well-being of every staff member. Whether through open communication, one-on-one support, or career advancement opportunities, we work closely with our staff to help them succeed.
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Diverse and Inclusive Community:{" "}
            </span>
            {" "}At Olerai Schools, we celebrate diversity and inclusivity. We are proud to create a supportive community where staff and learners from all backgrounds can thrive. We believe that a diverse team brings diverse perspectives, enriching the educational experience for everyone.
          </p>
          <p className="text-dark ">
            <i className=" fa fa-check text-primary me-2"></i>
            <span className="fw-bold">
              Competitive Benefits Package:{" "}
            </span>
            {" "}Olerai Schools offers a comprehensive benefits package, including health insurance, a private pension fund and a staff SACCO to support financial wellness. Our commitment to staff welfare also extends to comprehensive medical coverage and wellness programs.
          </p>
        </div>
        <div data-aos="fade-up" id="involved" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginLeft: "auto", marginRight: "auto" }}>
          <h1 className="text-lg fw-bold my-4">
            Opportunities to Grow
          </h1>
          <p className="text-dark">
            We take pride in nurturing talent from within. Staff are encouraged to take on leadership roles and explore new areas of interest within the school. Whether it’s through mentoring new staff, participating in curriculum development, or leading school-wide initiatives, there are always opportunities for personal and professional growth.
          </p>
        </div>
        <div data-aos="fade-up" id="involved" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginLeft: "auto", marginRight: "auto" }}>
          <h1 className="text-lg fw-bold my-4">
            Become a Part of Olerai Schools
          </h1>
          <p className="text-dark">
            If you are passionate about education and eager to make a lasting difference in the lives of learners, Olerai Schools is the place for you. We are always looking for talented, motivated and caring individuals to join our growing team.
          </p>
        </div>
        <div data-aos="fade-up" className="py-3" style={{ textAlign: "center", paddingLeft: "6%", paddingRight: "6%", justifyContent: "center", display: "grid", maxWidth: "1000px", marginRight: "auto", marginLeft: "auto" }}>
          <h1 className="text-lg fw-bold my-4">
            Contact Us
          </h1>
          <p className="text-dark  text-center">
            Please fill in the below job application form to register your interest in a particular role. Your details shall be saved in our database and we shall contact you should an opportunity arise that matches your profile.
          </p>
          <p className="text-dark text-center fw-bold">
            Join Olerai Schools today and be part of a team that is shaping the future, one learner at a time!
          </p>
          <iframe style={{ width: "100%", height: "920px", border: "none", borderRadius: "4px" }} src="https://forms.office.com/r/APKYPaZiJi"></iframe>
        </div>
      </div>
    </>
  );
}
