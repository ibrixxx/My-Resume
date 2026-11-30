import React from "react";
import HeroCanvas from "./HeroCanvas";

const Header = ({ data }) => (
  <>
    <nav className="nav" aria-label="Main">
      <a className="nav__brand" href="#home">
        {data.name}
      </a>
      <ul>
        <li>
          <a href="#work">Work</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>

    <header id="home" className="hero dark">
      <HeroCanvas />
      <p className="hero__intro">
        Based in {data.address.city}. {data.occupation}. {data.description}.
      </p>
      <h1 className="hero__name">
        {data.name.split(" ").map((word) => (
          <span key={word}>{word} </span>
        ))}
      </h1>
    </header>
  </>
);

export default Header;
