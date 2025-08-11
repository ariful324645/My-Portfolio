import React from "react";
import Hero from "./Hero";
import AboutMe from "./AboutMe";
import Skill from "./Skill";
import EducationalQualification from "./EducationalQualification";
import Contact from "./Contact";

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <AboutMe></AboutMe>
      <Skill></Skill>
      <EducationalQualification></EducationalQualification>
      <Contact></Contact>
    </div>
  );
};

export default Home;
