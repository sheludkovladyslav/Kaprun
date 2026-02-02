import { useState } from "react";
import { Intro } from "./Intro/Intro";
import About from "./About/About";
import Products from "./Products/Products";

export const Home = () => {
  return (
    <>
      <Intro></Intro>
      <About></About>
      <Products></Products>
    </>
  );
};
