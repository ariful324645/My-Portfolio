import React from "react";
import Hero from "./Hero";
import AboutMe from "./AboutMe";
import Skill from "./Skill";
import EducationalQualification from "./EducationalQualification";
import Contact from "./Contact";
import Projects from "./Projects";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <AboutMe></AboutMe>
      <Skill></Skill>
      <EducationalQualification></EducationalQualification>
      <Projects></Projects>
      <Contact></Contact>

    </div>
  );
};

export default Home;
