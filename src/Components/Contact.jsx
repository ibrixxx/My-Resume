import React from "react";

const Contact = ({ data }) => (
  <section id="contact" className="section contact">
    <div className="wrap">
      <h2 className="contact__lead">{data.contactmessage}</h2>
      <a className="contact__mail" href={`mailto:${data.email}`}>
        {data.email}
      </a>

      <dl className="contact__details">
        <div>
          <dt>Phone</dt>
          <dd>
            <a href={`tel:${data.phone.replace(/\s/g, "")}`}>{data.phone}</a>
          </dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>
            {data.address.city}, {data.address.state}
          </dd>
        </div>
        <div>
          <dt>Portfolio</dt>
          <dd>
            <a href={data.resumedownload} download>
              Download PDF
            </a>
          </dd>
        </div>
        <div>
          <dt>Elsewhere</dt>
          <dd>
            <ul className="contact__social">
              {data.social.map((network) => (
                <li key={network.name}>
                  <a href={network.url}>{network.name}</a>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default Contact;
