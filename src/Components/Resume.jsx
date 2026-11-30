import React from "react";

const Timeline = ({ title, items }) => (
  <>
    <h3 className="xp__sub">{title}</h3>
    <ol className="timeline">
      {items.map((item) => (
        <li key={item.company || item.school} className="job">
          <img src={`/images/${item.image}`} alt="" width="48" height="48" loading="lazy" />
          <div>
            <h4 className="job__name">{item.company || item.school}</h4>
            <p className="job__role">
              {item.title || item.degree}
              <span>{item.years || item.graduated}</span>
            </p>
            <p className="job__desc">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  </>
);

const Resume = ({ data }) => (
  <section id="experience" className="section xp dark">
    <div className="wrap xp__grid">
      <h2 className="h2">Experience</h2>
      <div>
        <Timeline title="Work" items={data.work} />
        <Timeline title="Education" items={data.education} />
      </div>
    </div>
  </section>
);

export default Resume;
