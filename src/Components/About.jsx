import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2>About Me</h2>
        <p>
          I am a passionate front-end web developer from Dhaka. I enjoy creating clean, responsive, and user-friendly websites. My goal is to help businesses and individuals establish a strong online presence.
        </p>

        <div className="skills">
          <div className="skill">
            <h4>HTML & CSS</h4>
            <div className="skill-bar">
              <span style={{ width: "90%" }}></span>
            </div>
          </div>

          <div className="skill">
            <h4>JavaScript</h4>
            <div className="skill-bar">
              <span style={{ width: "75%" }}></span>
            </div>
          </div>

          <div className="skill">
            <h4>React</h4>
            <div className="skill-bar">
              <span style={{ width: "65%" }}></span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;