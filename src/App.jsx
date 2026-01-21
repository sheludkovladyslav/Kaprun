import "./styles/reset.css";
import "./styles/common.css";
import "./styles/variables.css";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { Home } from "./components/Home";
import { Info } from "./components/Info";
import Header from "./components/header/Header";
import { NotFound } from "./components/404/NotFound";
import { Layout } from "./components/Layout/Layout";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/info" element={<Info />}></Route>
      </Route>

      <Route path="*" element={<NotFound />}></Route>
    </Routes>
  );
}

export default App;
