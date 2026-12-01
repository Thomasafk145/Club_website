import Nav from "../components/Nav";
import "./Home.css";

export default function Home() {
  return (
    <>
      <Nav />

      <main id="HomePage">
        {/* Hero Section */}
        <section id="HomeHero">
          <h1>VOLT:Engineering</h1>

          <h2>Build it. Break it. Improve it. Compete.</h2>

          <p>
            We're VOLT Engineering, a student-led engineering club where ideas
            become real projects. From building robots to exploring new
            engineering skills, we work together, experiment, solve problems,
            and turn our ideas into something real.
          </p>

          <p>
            No experience required. Just curiosity and a willingness to build.
          </p>
        </section>

        {/* About the Club */}
        <section id="HomeAbout">
          <h2>What Is VOLT Engineering?</h2>

          <p>
            VOLT Engineering is a club for students interested in engineering,
            technology, building, and learning new skills. Members work together
            on projects, share ideas, and get hands-on experience with real
            engineering challenges.
          </p>

          <p>
            Whether you're experienced or just getting started, there's always
            something new to learn and something you can contribute.
          </p>
        </section>

        {/* Robobots Preview */}
        <section id="HomeRobobots">
          <h2>Robobots</h2>

          <p>
            Design, build, and test combat robots. Learn about mechanical
            design, electronics, fabrication, and problem-solving while working
            together to build a robot and compete.
          </p>

          <p>Take an idea, turn it into a machine, and see what it can do.</p>

          <a href="/robobots">Explore Robobots</a>
        </section>

        {/* Other Page Preview */}
        <section id="HomeProjects">
          <h2>Explore Engineering</h2>

          <p>
            Engineering is more than just robots. It's about creativity,
            experimentation, solving problems, and turning ideas into something
            real. Explore what we're working on and what engineering has to
            offer.
          </p>

          <a href="/projects">Explore More</a>
        </section>

        {/* Join Section */}
        <section id="HomeJoin">
          <h2>Come Build With Us</h2>

          <p>
            Bring your ideas, learn new skills, meet other people interested in
            engineering, and help us build something awesome. You don't need
            experience to get started.
          </p>

          <p>
            <strong>Meetings:</strong> Tuesdays, 2:45–4:45 PM
          </p>

          <p>
            <strong>Who:</strong> 11th and 12th grade students
          </p>

          <p>
            <strong>Location:</strong> Computer Programming Lab
          </p>

          <h3>Build something bigger than an idea.</h3>
        </section>
      </main>
    </>
  );
}
