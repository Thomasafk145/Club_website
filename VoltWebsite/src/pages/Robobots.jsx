import Nav from "../components/Nav";
import "./Robobots.css";

const robobotImages = {
  battle:
    "https://images.squarespace-cdn.com/content/v1/5d365e89644809000105ce08/db3ed42a-6a5a-4b5f-9e3c-3131bc6dc564/Spoiler-BB2022-ep719-SawBlaze-vs-HUGE-photo-Daniel-Longmire-2925.jpg",
  workshop:
    "https://www.uml.edu/Images/Students%20working%20on%20robot_tcm18-233861.jpg?w=l",
};

function Robobots() {
  return (
    <>
      <Nav />
      <main className="robobots-page">
        <section className="robobot-hero">
          <div className="robobot-hero-content">
            <span className="section-label">
              VOLT ENGINEERING / DIVISION 02
            </span>
            <h1>
              Build it.
              <br />
              Break it.
              <br />
              <span>Improve it.</span>
            </h1>
            <p>
              Design, build, and compete with combat robots. Turn engineering
              ideas into machines that can take on the competition.
            </p>
            <a href="#robobot-about" className="robobot-button">
              Explore Robobots ↓
            </a>
          </div>
        </section>

        <section id="robobot-about" className="robobot-intro">
          <div>
            <span className="section-label">01 / THE PROJECT</span>
            <h2>
              Engineering meets
              <br />
              <span>competition.</span>
            </h2>
          </div>
          <div>
            <p>
              We build robots, put them in the arena, and see what they can do.
              From coming up with ideas to building and testing our robots,
              there's always something to work on.
            </p>
            <p>
              Robobots is an opportunity to learn new skills, work with others,
              and apply engineering concepts to a real project.
            </p>
          </div>
        </section>

        <section className="robobot-showcase">
          <div className="robobot-showcase-image">
            <img
              src={robobotImages.battle}
              alt="Combat robots colliding during a BattleBots match"
            />
          </div>
          <div className="robobot-showcase-caption">
            <span>COMBAT ROBOTICS</span>
            <span>DESIGN / BUILD / COMPETE</span>
          </div>
        </section>

        <section className="robobot-activities">
          <div className="robobot-section-heading">
            <span className="section-label">02 / WHAT WE DO</span>
            <h2>From concept to competition.</h2>
            <p>
              Every robot starts with an idea. Here's how we turn those ideas
              into something real.
            </p>
          </div>
          <div className="activity-grid">
            <div className="activity-card">
              <span>01</span>
              <h3>Design</h3>
              <p>
                Come up with ideas, plan designs, and figure out how to make
                them work.
              </p>
            </div>
            <div className="activity-card">
              <span>02</span>
              <h3>Build</h3>
              <p>Get hands-on and build, assemble, and repair robots.</p>
            </div>
            <div className="activity-card">
              <span>03</span>
              <h3>Learn</h3>
              <p>
                Develop skills in mechanical engineering, electronics,
                fabrication, and programming.
              </p>
            </div>
            <div className="activity-card">
              <span>04</span>
              <h3>Compete</h3>
              <p>
                Take your robot into the arena and compete against other teams.
              </p>
            </div>
          </div>
        </section>

        <section className="robobot-workshop">
          <img
            src={robobotImages.workshop}
            alt="Students collaborating while building a robot"
          />
          <div>
            <span className="section-label">HANDS-ON ENGINEERING</span>
            <h2>Build, test, and improve.</h2>
            <p>
              Work together to turn a design into a working robot, then test it
              and make it better.
            </p>
          </div>
        </section>

        <section className="robobot-video-section">
          <div className="robobot-video-heading">
            <span className="section-label">03 / SEE IT IN ACTION</span>
            <h2>Welcome to Robobots.</h2>
            <p>See what combat robotics is all about.</p>
          </div>
          <div className="robobot-video">
            <iframe
              src="https://www.youtube.com/embed/gGdrfUelWRE"
              title="2026 RoboBOTS rumble battle"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>

        <section id="robobot-join">
          <span className="section-label">04 / GET INVOLVED</span>
          <h2>
            Ready to build
            <br />
            <span>something?</span>
          </h2>
          <p>
            You don't need to know anything about robots to join. Just show up,
            bring some ideas, and be ready to learn, build, and have fun.
          </p>
          <div className="robobot-meeting">
            <div>
              <span>WHEN</span>
              <h3>Every Tuesday</h3>
              <p>2:45 PM – 4:45 PM</p>
            </div>
            <div>
              <span>WHERE</span>
              <h3>Computer Programming Lab</h3>
              <p>Grey hallway</p>
            </div>
            <div>
              <span>WHO</span>
              <h3>Grades 11–12</h3>
              <p>ECTS students</p>
            </div>
          </div>
          <h3 className="robobot-ending">
            Build it. Break it. Improve it. Compete.
          </h3>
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

export default Robobots;
