import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";
export const Layout = () => {
  return (
    <>
      <header className="header">
        <Header />
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="main__footer">
        <Footer />
      </footer>
    </>
  );
};
