import "./NotFound.css";
import { Link } from "react-router-dom";
import { RiToolsFill } from "react-icons/ri";

export const NotFound = () => {
  return (
    <section className="main__notfound notfound">
      <div className="notfound__container container">
        <RiToolsFill className="notfound__icon"></RiToolsFill>
        <h2 className="notfound__404">404</h2>
        <h2 className="notfound__info">Сторінка не знайдена</h2>
        <p className="notfound__paragraph">
          Ми будемо раді бачити вас разом з Kaprun!
        </p>
        <Link to={"/Home"} className="notfound__button button">
          На головну сторінку
        </Link>
      </div>
    </section>
  );
};
