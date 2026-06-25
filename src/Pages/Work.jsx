

function Work() {
  const projects = [
    {
      title: "AI Recipe Generator",
      year: "2026",
      desc: "AI-powered recipe generator built with React.js and Gemini API. Generates complete recipes from ingredients with real-time responses.",
      tech: ["React.js", "Gemini API", "CSS3", "Netlify"],
      link: "https://recipe-generator-bitex.netlify.app/",
      linkGithub: "https://github.com/S-Saood/Recipe-Generator"
    },

    {
      title: "Atmosphere - Weather Dashboard",
      year: "2026",
      desc: "Responsive weather application displaying current weather and forecasts using OpenWeather API with dark mode support.",
      tech: ["React.js", "REST API", "CSS3"],
      link: "https://weatherappbitex.netlify.app/",
      linkGithub: "https://github.com/S-Saood/Weather_App_BiteX"
    },

    {
      title: "Notiva Keeper",
      year: "2026",
      desc: "Notes application with CRUD operations and localStorage persistence using React Hooks and Material UI.",
      tech: ["React.js", "Material UI", "LocalStorage"],
      link: "https://notivakeeperapp.netlify.app/",
      linkGithub: "https://github.com/S-Saood/Notiva_Keeper_App"
    }
  ];

  return (
    <>

      <section className="projects">
        <div className="heading">
          <span>My Projects</span>

          <h1>Check out my latest work</h1>

          <p>
            I've worked on a variety of projects, from simple websites to
            interactive applications. Here are some of my favorites.
          </p>
        </div>

        <div className="cards">
          {projects.map((project, index) => (
            <div className="card" key={index}>
              <h2>{project.title}</h2>

              <small>{project.year}</small>

              <p>{project.desc}</p>

              <div className="tags">
                {project.tech.map((tag, i) => (
                  <span key={i}>{tag}</span>
                ))}
              </div>

              <a href={project.link} target="_blank">
                Website
              </a>
              <a className="github-link" href={project.linkGithub} target="_blank">Github</a>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}

export default Work;