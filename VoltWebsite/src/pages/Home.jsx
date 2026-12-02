import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Nav />

      <main id="HomePage">
        {/* HERO */}
        <section id="HomeHero">
          <div className="hero-content">
            <span className="section-label">ECTS STUDENT ENGINEERING CLUB</span>

            <h1>VOLT:Engineering</h1>

            <h2>Design. Build. Innovate.</h2>

            <p>
              We're VOLT Engineering, a student-led engineering club where ideas
              become real projects. Explore technology, develop new skills, and
              turn your ideas into something real.
            </p>

            <p>
              No experience required. Just curiosity and a willingness to build.
            </p>

            <div className="hero-buttons">
              <Link to="/drones" className="button-primary">
                Explore Drones →
              </Link>

              <Link to="/robobots" className="button-outline">
                Explore Robobots →
              </Link>
            </div>
          </div>

          <div className="hero-bottom">
            <span>DESIGN</span>
            <span className="hero-line"></span>
            <span>BUILD</span>
            <span className="hero-line"></span>
            <span>INNOVATE</span>
          </div>
        </section>

        {/* ABOUT VOLT */}
        <section id="HomeAbout">
          <div className="intro-heading">
            <span className="section-label">WHO WE ARE</span>

            <h2>
              More than a club.
              <br />A place to <span>create.</span>
            </h2>
          </div>

          <div className="intro-description">
            <p>
              VOLT Engineering brings students together through technology,
              creativity, and hands-on learning. We believe the best way to
              understand engineering is to actually build something.
            </p>

            <p>
              Whether you're interested in drones, robotics, or learning new
              technical skills, there's a place for you at VOLT.
            </p>
          </div>
        </section>

        {/* CLUB DIVISIONS */}
        <section id="HomeDivisions">
          <div className="division-heading">
            <div>
              <span className="section-label">WHAT WE DO</span>
              <h2>Explore our projects.</h2>
            </div>

            <p>
              Different interests. Different projects. One engineering
              community.
            </p>
          </div>

          <div className="division-grid">
            {/* DRONES */}
            <Link to="/drones" className="division-card">
              <div className="division-image">
                <img src="../src/assets/Drone2.jpg" alt="VOLT drone program" />
                <span className="division-number">01</span>
              </div>

              <div className="division-content">
                <h3>Drones</h3>

                <p>
                  Explore aviation through hands-on drone piloting, flight
                  training, drone technology, and preparation for FAA Part 107
                  certification.
                </p>

                <span className="division-link">EXPLORE DRONES ↗</span>
              </div>
            </Link>

            {/* ROBOBOTS */}
            <Link to="/robobots" className="division-card">
              <div className="division-image">
                <img
                  src="../src/assets/robobots1.png"
                  alt="VOLT Robobots project"
                />
                <span className="division-number">02</span>
              </div>

              <div className="division-content">
                <h3>Robobots</h3>

                <p>
                  Design, build, and compete with combat robots. Learn
                  mechanical design, electronics, fabrication, and programming
                  through hands-on projects.
                </p>

                <span className="division-link">EXPLORE ROBOBOTS ↗</span>
              </div>
            </Link>
          </div>
        </section>

        {/* HANDS-ON ENGINEERING */}
        <section id="HomeProjects">
          <div className="experience-image">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200"
              alt="Students working on an engineering project"
            />
          </div>

          <div className="experience-content">
            <span className="section-label">LEARN BY DOING</span>

            <h2>
              Turn curiosity
              <br />
              into <span>capability.</span>
            </h2>

            <p>
              Engineering isn't just about learning concepts. It's about testing
              ideas, solving problems, making mistakes, and improving your
              designs.
            </p>

            <ul>
              <li>Hands-on projects and experimentation</li>
              <li>Mechanical and electrical design</li>
              <li>Programming and technology</li>
              <li>Teamwork and problem-solving</li>
            </ul>
          </div>
        </section>

        {/* JOIN */}
        <section id="HomeJoin">
          <span className="section-label">GET INVOLVED</span>

          <h2>
            Have an idea?
            <br />
            Let's build it.
          </h2>

          <p>
            You don't need to be an expert to get started. Bring your curiosity,
            learn new skills, and become part of something bigger.
          </p>

          <div className="meeting-info">
            <p>
              <strong>Meetings:</strong> Tuesdays, 2:45–4:45 PM
            </p>

            <p>
              <strong>Who:</strong> 11th and 12th grade students
            </p>

            <p>
              <strong>Location:</strong> Computer Programming Lab
            </p>
          </div>

          <h3>Build something bigger than an idea.</h3>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-brand">
          <h2>
            VOLT<span>:</span>Engineering
          </h2>
          <p>Design. Build. Innovate.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/drones">Drones</Link>
          <Link to="/robobots">Robobots</Link>
        </div>

        <div className="footer-bottom">
          <p>VOLT Engineering | ECTS</p>
          <p>Built by students, for students.</p>
        </div>
      </footer>
    </>
  );
}
