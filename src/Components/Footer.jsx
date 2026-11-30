import React from "react";

const Footer = ({ data }) => (
  <footer className="footer">
    <div className="wrap">
      <p>
        © {new Date().getFullYear()} {data.name}
      </p>
      <a href="#home">Back to top</a>
    </div>
  </footer>
);

export default Footer;
