import Nav from "../components/Nav";
import "./Drone_style.css";

const droneImages = {
  flying:
    "https://bangkokvideorental.com/wp-content/uploads/2023/05/quadcopter-flying-park.jpg",
  training:
    "https://static.wixstatic.com/media/b93700_fc6c85366e9d497db5468406dede9b24~mv2.jpg/v1/fill/w_980%2Ch_551%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/b93700_fc6c85366e9d497db5468406dede9b24~mv2.jpg",
  pilot:
    "https://cdn.shopify.com/s/files/1/0241/2019/7225/files/vliegles-02.jpg?v=1701718469",
  faa: "https://swg.media/images/SWG_faa_107_certified.png",
};

function Drones() {
  return (
    <>
      <Nav />
      <main className="drones-page">
        <section className="drone-hero">
          <div className="drone-hero-content">
            <span className="section-label">
              VOLT ENGINEERING / DIVISION 01
            </span>
            <h1>
              Take your ideas
              <br />
              <span>to new heights.</span>
            </h1>
            <p>
              Explore aviation through hands-on drone piloting, practical flight
              training, and modern drone technology.
            </p>
            <a href="#drone-about" className="drone-button">
              Explore the Program ↓
            </a>
          </div>
        </section>

        <section id="drone-about" className="drone-intro">
          <div>
            <span className="section-label">01 / THE PROGRAM</span>
            <h2>
              Discover the world
              <br />
              of <span>drone technology.</span>
            </h2>
          </div>
          <div>
            <p>
              VOLT's Drone Program provides students with the opportunity to
              explore aviation through hands-on drone piloting and practical
              flight training.
            </p>
            <p>
              Whether you're completely new to drones or already have
              experience, our program offers an environment to develop your
              skills, learn flight fundamentals, and gain confidence as a pilot.
            </p>
          </div>
        </section>

        <section className="drone-feature">
          <div className="drone-feature-image">
            <img
              src={droneImages.flying}
              alt="Quadcopter drone hovering outdoors"
            />
          </div>
          <div className="drone-feature-content">
            <span className="section-label">02 / FLIGHT TRAINING</span>
            <h2>Learn to fly.</h2>
            <p>
              Get hands-on experience with drone piloting and learn the
              fundamentals of flight. Develop your abilities through practical
              training and experimentation.
            </p>
            <p>
              Our program welcomes students of all experience levels, from
              beginners to more experienced pilots.
            </p>
          </div>
        </section>

        <section className="drone-feature drone-feature-reverse">
          <div className="drone-feature-image">
            <img
              src={droneImages.training}
              alt="Student practicing drone flight with a controller"
            />
          </div>
          <div className="drone-feature-content">
            <span className="section-label">03 / KNOWLEDGE & SAFETY</span>
            <h2>Understand the technology.</h2>
            <p>
              Flying a drone involves more than controlling its movement.
              Students learn about drone technology, flight fundamentals,
              regulations, and safe operating practices.
            </p>
            <p>
              Build the knowledge needed to operate drones responsibly and
              understand how this technology is used in the real world.
            </p>
          </div>
        </section>

        <section className="drone-faa">
          <div className="drone-faa-content">
            <span className="section-label">04 / FUTURE OPPORTUNITIES</span>
            <h2>
              Prepare for
              <br />
              <span>what's next.</span>
            </h2>
            <p>
              VOLT plans to offer training opportunities to help students
              prepare for the FAA Part 107 Remote Pilot Certification.
            </p>
            <p>
              This certification can open doors to further education and
              potential career opportunities in the growing drone industry.
            </p>
          </div>
          <div className="drone-faa-image">
            <img
              src={droneImages.faa}
              alt="Part 107 remote pilot certification graphic"
            />
          </div>
        </section>

        <section className="drone-pilot-photo">
          <img
            src={droneImages.pilot}
            alt="Drone flight trainees practicing outdoors"
          />
        </section>

        <footer className="division-footer">
          <h2>
            VOLT<span>:</span>Engineering
          </h2>
          <p>Design. Build. Innovate.</p>
          <div>
            <a href="/">Home</a>
            <a href="/drones">Drones</a>
            <a href="/robobots">Robobots</a>
          </div>
          <small>VOLT Engineering | ECTS</small>
        </footer>
      </main>
    </>
  );
}

export default Drones;
