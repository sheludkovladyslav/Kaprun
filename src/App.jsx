import "./styles/reset.css";
import "./styles/common.css";
import "./styles/variables.css";
import "./components/Background/Background.css";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Home } from "./components/Home";
import { Info } from "./components/Info";
import { NotFound } from "./components/404/NotFound";
import { Layout } from "./components/Layout/Layout";
import OurProducts from "./components/OurProducts";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />}></Route>
        <Route path="/Info" element={<Info />}></Route>
        <Route path="/Products" element={<OurProducts />}></Route>
      </Route>

      <Route path="*" element={<NotFound />}></Route>
    </Routes>
  );
}

export default App;
