import { useState } from "react";
import { Intro } from "./Intro/Intro";
import About from "./About/About";

export const Home = () => {
  return (
    <>
      <Intro></Intro>
      <About></About>
    </>
  );
};
