import { pageMetadata } from "@/lib/metadata";
import PageHeader from "@/components/PageHeader";

export const metadata = pageMetadata({ title: "Clubs", path: "/Clubs/" });

export default function ClubsPage() {
  return (
    <>
      <PageHeader title="Clubs" />
      <div id="tab-5" className="tab-pane py-5 px-3" role="tabpanel">
        <div className="row" style={{ maxWidth: "1000px", marginLeft: "auto", marginRight: "auto" }}>
          <p className="my-4">
            At Olerai Schools, we believe that extracurricular activities play a vital role in the holistic development of our learners. Our diverse range of programs provides opportunities for learners to explore their interests, develop new skills and foster a well-rounded education. Our current extracurricular offerings include:
          </p>
          <div className="col-lg-12 py-2" id="extra">
            <h5 className="text-uppercase text-dark">
              Ballet
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} src="/assets/img/osk/dm (81)_compressed.jpg" />
              <p className="mb-4">
                Our ballet program offers learners the chance to develop grace, coordination and discipline through classical dance training. Taught by experienced instructors, the classes cater to various skill levels, from beginners to advanced dancers.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Chess
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} src="/assets/img/dm_(86)_2_compressed.jpg" />
              <p className="mb-4">
                Our chess club encourages strategic thinking, problem-solving and patience. learners learn to think critically and develop their cognitive skills while engaging in friendly competition and intellectual camaraderie.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Coding and Robotics
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} src="/assets/img/ops_rongai/dm_(93)_2_compressed.jpg" />
              <p className="mb-4">
                Unlock the future with our dynamic coding program! Designed for enthusiasts of all levels, our coding activities range from learning basic programming concepts to tackling advanced projects. Join a supportive community where you can build apps, create games and explore the limitless possibilities of technology while developing problem-solving and critical thinking skills.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Music
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} src="/assets/img/dm (14)_compressed.jpg" />
              <p className="mb-4">
                Experience the joy of music through our diverse and engaging music program! From learning to play an instrument to participating in school bands and choirs, our program is designed to nurture your musical talents and passion. Join us to explore different genres, collaborate with fellow musicians and perform at various events, making music an integral part of your school journey.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Soccer Academy
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} alt="football" src="/assets/img/svgs/football.png" />
              <p className="mb-4">
                We are dedicated to the comprehensive development of our learners, encompassing physical, social, emotional and intellectual growth. Our programs and activities are designed to nurture well-rounded individuals who are confident, compassionate and capable.
              </p>
            </div>
          </div>
          <div className="col-lg-12">
            <h5 className="text-uppercase text-dark">
              Skating
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} alt="skating" src="/assets/img/svgs/skating.png" />
              <p className="mb-4">
                Dive into the exhilarating world of skating at our school! Whether you're gliding on roller skates or mastering tricks on a skateboard, our skating program offers a vibrant community and plenty of opportunities to refine your skills. Join us for fun sessions, skill-building workshops and friendly competitions that make every ride an adventure.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Swimming
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} alt="swimming" src="/assets/img/svgs/swimming.png" />
              <p className="mb-4">
                Swimming classes at Olerai Schools offer a comprehensive program that teaches water safety, basic strokes and advanced techniques. Swimming is an excellent way to build physical strength, endurance and confidence in the water
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Taekwondo
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} alt="taekwondo" src="/assets/img/svgs/taekwondo.png" />
              <p className="mb-4">
                Our Taekwondo program instills discipline, respect and self-defense skills. Taught by certified instructors, learners progress through various belt levels, learning the art of this martial discipline and building physical and mental resilience.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Tennis
            </h5>
            <div className="d-block">
              <img className="mb-2" style={{ objectFit: "contain" }} alt="tennis" src="/assets/img/svgs/tennis.png" />
              <p className="mb-4">
                Tennis lessons at Olerai Schools provide learners with the opportunity to learn and enjoy this dynamic sport. Through structured training sessions, learners improve their agility, coordination and strategic thinking while having fun.
              </p>
            </div>
            <h5 className="text-uppercase text-dark">
              Additional Activities
            </h5>
            <p className="mb-4">
              We are continually expanding our extracurricular offerings to ensure that every learner can find and pursue their passions. From arts and crafts to drama and music, there is something for everyone at Olerai Schools.
            </p>
          </div>
          <p className="mb-4">
            By participating in these activities, our learners gain valuable life skills, build lasting friendships and enhance their overall educational experience. We encourage all learners to explore these opportunities and discover new interests and talents.
          </p>
        </div>
      </div>
    </>
  );
}
