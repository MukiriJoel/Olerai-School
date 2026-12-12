// The blue title banner shown at the top of every inner page.
export default function PageHeader({ title }) {
  return (
    <div className="container-fluid bg-breadcrumb">
      <div className="container text-center py-5" style={{ maxWidth: "900px" }}>
        <h1 data-aos="fade-in" data-aos-duration="900" data-aos-delay="400" className="text-white display-3 mb-4">
          {title}
        </h1>
      </div>
    </div>
  );
}
