import "./styles/reset.css";
import "./styles/common.css";
import "./styles/variables.css";
import "./components/Background/Background.css";
import { Route, Routes } from "react-router-dom";
import { NotFound } from "./components/404/NotFound";
import { Layout } from "./components/Layout/Layout";
import { Suspense, lazy } from "react";

const Home = lazy(() =>
  import("./components/Home").then((m) => ({ default: m.Home })),
);
const Info = lazy(() =>
  import("./components/Info").then((m) => ({ default: m.Info })),
);
const OurProducts = lazy(() => import("./components/OurProducts"));

export default function App() {
  return (
    <Suspense fallback={<div />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/Info" element={<Info />} />
          <Route path="/Products" element={<OurProducts />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
