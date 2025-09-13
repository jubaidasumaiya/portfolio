import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm <span className="highlight">Jobaida</span></h1>
        <h2>Front-End Web Developer</h2>
        <p>I create clean, modern, and responsive websites to help businesses grow online.</p>
        <a href="#portfolio" className="btn">View My Work</a>
      </div>
    </section>
  );
}

export default Hero;