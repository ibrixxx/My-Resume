import React from "react";
import { Analytics } from "@vercel/analytics/react";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Contact from "./Components/Contact";
import Tools from "./Components/Tools";
import Portfolio from "./Components/Portfolio";
import resumeData from "./resumeData.json";

const App = () => (
  <>
    <Header data={resumeData.main} />
    <main>
      <About data={resumeData.main} />
      <Portfolio data={resumeData.portfolio} />
      <Resume data={resumeData.resume} />
      <Tools data={resumeData.resume} />
      <Contact data={resumeData.main} />
      <Footer data={resumeData.main} />
    </main>
    <Analytics />
  </>
);

export default App;
