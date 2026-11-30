import React from "react";

const FEATURED = 4;

const Project = ({ project, Title, lazy = true }) => (
  <>
    <a className="shot" href={project.url} tabIndex="-1" aria-hidden="true">
      <img
        src={`/images/portfolio/${project.image}`}
        alt=""
        loading={lazy ? "lazy" : undefined}
        decoding="async"
      />
    </a>
    <div className="project__text">
      <Title className="project__title">{project.title}</Title>
      <p className="project__desc">{project.description}</p>
      <p className="project__tech">{project.technologies.join(", ")}</p>
      <a className="btn" href={project.url}>
        Visit {new URL(project.url).hostname.replace("www.", "")}
        <span className="sr-only">, {project.title}</span>
      </a>
    </div>
  </>
);

const Portfolio = ({ data }) => {
  const featured = data.projects.slice(0, FEATURED);
  const rest = data.projects.slice(FEATURED);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2 className="h2">Selected work</h2>

        <ol className="stack" style={{ "--n": featured.length }}>
          {featured.map((project, i) => (
            <li key={project.title} className="card" style={{ "--i": i }}>
              <article className="card__inner">
                <Project project={project} Title="h3" />
              </article>
            </li>
          ))}
        </ol>

        <h3 className="more__head">More work</h3>
        <ul className="more">
          {rest.map((project) => (
            <li key={project.title} className="tile">
              <Project project={project} Title="h4" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Portfolio;
