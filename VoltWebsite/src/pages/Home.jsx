import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import "./Home.css";

const images = {
  workshop:
    "https://www.uml.edu/Images/Students%20working%20on%20robot_tcm18-233861.jpg?w=l",
  drone:
    "https://bangkokvideorental.com/wp-content/uploads/2023/05/quadcopter-flying-park.jpg",
  combat:
    "https://images.squarespace-cdn.com/content/v1/5d365e89644809000105ce08/db3ed42a-6a5a-4b5f-9e3c-3131bc6dc564/Spoiler-BB2022-ep719-SawBlaze-vs-HUGE-photo-Daniel-Longmire-2925.jpg",
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="HomePage">
        <section id="HomeHero">
          <div className="home-hero-overlay" />
          <div className="home-hero-content">
            <span className="section-label">ECTS STUDENT ENGINEERING CLUB</span>
            <h1>
              Ideas into action.
              <br />
              <span>Built by students.</span>
            </h1>
            <p>
              VOLT Engineering brings students together to explore technology,
              develop practical skills, and turn ideas into real projects.
            </p>
            <div className="hero-buttons">
              <Link to="/drones" className="button-primary">
                Explore Our Projects ↗
              </Link>
              <Link to="/robobots" className="button-outline">
                Discover Robobots
              </Link>
            </div>
          </div>
          <div className="hero-bottom">
            <span>DESIGN</span>
            <span />
            <span>BUILD</span>
            <span />
            <span>INNOVATE</span>
          </div>
        </section>

        <section id="HomeAbout">
          <div className="about-heading">
            <span className="section-label">WHO WE ARE</span>
            <h2>
              Engineering starts
              <br />
              with <span>curiosity.</span>
            </h2>
          </div>
          <div className="about-description">
            <p>
              VOLT Engineering is a student-led club at ECTS focused on hands-on
              engineering, technology, and creative problem-solving.
            </p>
            <p>
              We believe the best way to learn is by doing. Members work
              together on projects that challenge them to think creatively,
              develop technical skills, and bring their ideas to life.
            </p>
            <p>
              Whether you're interested in flying drones, building robots, or
              learning something new, there's a place for you at VOLT.
            </p>
          </div>
        </section>

        <section id="HomeDivisions">
          <div className="division-heading">
            <div>
              <span className="section-label">WHAT WE DO</span>
              <h2>Explore our projects.</h2>
            </div>
            <p>
              Different interests. Different challenges. One engineering
              community.
            </p>
          </div>

          <div className="division-grid">
            <Link to="/drones" className="division-card">
              <div className="division-image">
                <img
                  src={images.drone}
                  alt="Quadcopter drone flying outdoors"
                />
                <span className="division-number">01</span>
              </div>
              <div className="division-content">
                <span className="card-label">AVIATION & TECHNOLOGY</span>
                <h3>Drones</h3>
                <p>
                  Explore aviation through hands-on drone piloting, flight
                  training, drone technology, and preparation for FAA Part 107
                  certification.
                </p>
                <span className="division-link">EXPLORE DRONES ↗</span>
              </div>
            </Link>

            <Link to="/robobots" className="division-card">
              <div className="division-image">
                <img
                  src={images.combat}
                  alt="Combat robots competing in an arena"
                />
                <span className="division-number">02</span>
              </div>
              <div className="division-content">
                <span className="card-label">ROBOTICS & FABRICATION</span>
                <h3>Robobots</h3>
                <p>
                  Design, build, and compete with combat robots. Develop skills
                  in mechanical design, electronics, fabrication, and
                  programming.
                </p>
                <span className="division-link">EXPLORE ROBOBOTS ↗</span>
              </div>
            </Link>
          </div>
        </section>

        <section id="HomeProjects">
          <div className="experience-image">
            <img
              src={images.workshop}
              alt="Students working together to build a robot"
            />
          </div>
          <div className="experience-content">
            <span className="section-label">LEARN BY DOING</span>
            <h2>
              Don't just learn it.
              <br />
              <span>Build it.</span>
            </h2>
            <p>
              Engineering is about more than understanding how things work. It's
              about putting that knowledge to use.
            </p>
            <p>
              At VOLT, students get the opportunity to experiment, solve
              problems, work with technology, and develop skills through real
              projects.
            </p>
            <ul>
              <li>Hands-on projects and experimentation</li>
              <li>Mechanical and electrical design</li>
              <li>Programming and technology</li>
              <li>Teamwork and problem-solving</li>
            </ul>
          </div>
        </section>

        <section id="HomeJoin">
          <span className="section-label">GET INVOLVED</span>
          <h2>
            Make something
            <br />
            <span>happen.</span>
          </h2>
          <p>
            You don't need to be an expert to get started. Bring your curiosity,
            learn new skills, and become part of something bigger.
          </p>
          <div className="meeting-info">
            <div>
              <span>MEETINGS</span>
              <h3>Tuesdays</h3>
              <p>2:45 PM – 4:45 PM</p>
            </div>
            <div>
              <span>WHO CAN JOIN</span>
              <h3>ECTS students</h3>
              <p>Come try it out</p>
            </div>
            <div>
              <span>LOCATION</span>
              <h3>Computer Programming Lab</h3>
              <p>Grey hallway</p>
            </div>
          </div>
          <h3 className="join-ending">Design. Build. Innovate.</h3>
        </section>
      </main>

      <footer className="home-footer">
        <div className="footer-main">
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
        </div>
        <div className="footer-bottom">
          <p>VOLT Engineering | ECTS</p>
          <p>Built by students, for students.</p>
        </div>
      </footer>
    </>
  );
}
