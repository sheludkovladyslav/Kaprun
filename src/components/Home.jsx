import { useState } from "react";
import { Intro } from "./Intro/Intro";
import About from "./About/About";
import Products from "./Products/Products";
import Location from "./Location/Location";
import Reviews from "./Reviews/Reviews";
import Signup from "./signup/Signup";

export const Home = () => {
  return (
    <>
      <Intro></Intro>
      <About></About>
      <Products></Products>
      <Location></Location>
      <Reviews></Reviews>
      <Signup></Signup>
    </>
  );
};
