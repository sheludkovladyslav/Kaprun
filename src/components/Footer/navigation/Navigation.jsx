import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Navigation() {
  return (
    <>
      <div className="footer__navigation navigation">
        <h3 className="navigation__title footer__title">Навігація</h3>
        <ul className="navigation__list">
          <li className="navigation__item">
            <Link to={""}>Головна</Link>
          </li>
          <li className="navigation__item">
            <Link to={"/Products"}>Наші послуги</Link>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/Info#signup"}>
              Запис
            </HashLink>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/Info#contacts"}>
              Контакти
            </HashLink>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/Info#reviews"}>
              Залишити відгук
            </HashLink>
          </li>
        </ul>
      </div>
    </>
  );
}
