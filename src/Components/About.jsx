import React from "react";

const About = ({ data }) => (
  <section id="about" className="section">
    <div className="wrap about">
      <div className="about__photo">
        <img
          src={`/images/${data.image}`}
          alt={`Portrait of ${data.name}`}
          width="720"
          height="720"
        />
      </div>
      <div>
        <h2 className="h2">About me</h2>
        <p className="about__bio">{data.bio}</p>
        <a className="btn" href={data.resumedownload} download>
          Download CV (PDF)
        </a>
      </div>
    </div>
  </section>
);

export default About;
