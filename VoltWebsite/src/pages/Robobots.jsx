import Nav from "../components/Nav";
import "./Robobots.css";

function Robobots() {
  return (
    <>
      <div id="NavBarR">
        <h1 id="VTitleR">VOLT:Engineering</h1>
        <div id="NavPagesR">
          <Nav />
        </div>
      </div>
      <h1>Robobots</h1>
      <h3>We are currently working on a robobots project.</h3>
      <div id="BigRobobotDiv">
        <div className="RobobotDiv">
          <img
            id="RobobotImg"
            src="../src/assets/robobots1.png"
            alt="Robobot"
          />
        </div>
      </div>
      <div className="robobots-page">
        <section className="hero">
          <h1>Build it. Break it. Improve it. Compete.</h1>
          <p>
            Like robots, building stuff, or just want to try something new? Come
            design, build, and compete with us. No experience needed!
          </p>
        </section>

        <section id="about">
          <h2>What Is Robobots?</h2>
          <p>
            We build robots, put them in the arena, and see what they can do.
            From coming up with ideas to building and testing our robots,
            there's always something to work on. It's a chance to learn new
            skills, work with friends, and build something cool.
          </p>
        </section>

        <section id="activities">
          <h2>What Do We Do?</h2>
          <div className="activity-grid">
            <div className="activity-card">
              <h3>Design</h3>
              <p>Come up with ideas and figure out how to make them work.</p>
            </div>
            <div className="activity-card">
              <h3>Build</h3>
              <p>Get hands-on and build, assemble, and fix robots.</p>
            </div>
            <div className="activity-card">
              <h3>Learn</h3>
              <p>
                Pick up skills in engineering, electronics, and programming.
              </p>
            </div>
            <div className="activity-card">
              <h3>Compete</h3>
              <p>
                Take your robot into the arena and go up against other teams.
              </p>
            </div>
          </div>
        </section>
        <div className="RobobotDiv">
          <iframe
            id="RVid"
            width="754"
            height="424"
            src="https://www.youtube.com/embed/gGdrfUelWRE"
            title="2026 RoboBOTS rumble battle includes a strange looking competitor"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          ></iframe>
        </div>
        <section id="join">
          <h2>Want to Join?</h2>
          <p>
            You don't need to know anything about robots to join. Just show up,
            bring some ideas, and be ready to learn, build, and have fun.
          </p>
          <h3>
            We meet every Tuesday from 2:45-4:45 in the Computer Programming Lab
            in the grey hallway.
          </h3>
        </section>
      </div>
    </>
  );
}

export default Robobots;
