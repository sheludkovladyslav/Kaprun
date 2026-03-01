import { HashLink } from "react-router-hash-link";

export default function Navigation() {
  return (
    <>
      <div className="footer__navigation navigation">
        <h3 className="navigation__title footer__title">Навігація</h3>
        <ul className="navigation__list">
          <li className="navigation__item">
            <HashLink smooth to={"#intro"}>
              Головна
            </HashLink>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/products#overview"}>
              Наші послуги
            </HashLink>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/info#signup"}>
              Запис
            </HashLink>
          </li>
          <li className="navigation__item">
            <HashLink smooth to={"/#reviews"}>
              Залишити відгук
            </HashLink>
          </li>
        </ul>
      </div>
    </>
  );
}
