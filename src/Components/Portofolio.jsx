import "./Portofolio.css";
import proj1 from "../assets/project1.jpg";
import proj2 from "../assets/project2.jpg";
import proj3 from "../assets/project3.jpg";
import proj4 from "../assets/project4.jpg";
import proj5 from "../assets/project5.jpg";
import proj6 from "../assets/project6.jpg";

function Portofolio() {
  const projects = [
    { id: 1, title: "Project One", description: "Landing Page / HTML & CSS", image: proj1, link: "#" },
    { id: 2, title: "Project Two", description: "React Portfolio", image: proj2, link: "#" },
    { id: 3, title: "Project Three", description: "E-commerce Template", image: proj3, link: "#" },
    { id: 4, title: "Project Four", description: "Landing Page / JavaScript", image: proj4, link: "#" },
    { id: 5, title: "Project Five", description: "Responsive Website", image: proj5, link: "#" },
    { id: 6, title: "Project Six", description: "Business Template", image: proj6, link: "#" },
  ];

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <h2>My Work</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                <img src={project.image} alt={project.title} />
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portofolio;