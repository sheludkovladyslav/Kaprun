import { HashLink } from "react-router-hash-link";

export default function Content() {
  return (
    <>
      <div className="footer__content content">
        <h3 className="content__title footer__title">Контент сторінки</h3>
        <ul className="content__list">
          <li className="content__item">
            <HashLink smooth to={"/#intro"}>
              Огляд
            </HashLink>
          </li>
          <li className="content__item">
            <HashLink smooth to={"/#about"}>
              Коротко про сервіс
            </HashLink>
          </li>
          <li className="content__item">
            <HashLink smooth to={"/#available-products"}>
              Доступні послуги
            </HashLink>
          </li>
          <li className="content__item">
            <HashLink smooth to={"/#location"}>
              Де нас знайти?
            </HashLink>
          </li>
          <li className="content__item">
            <HashLink smooth to={"/#reviews"}>
              Ваші відгуки
            </HashLink>
          </li>
          <li className="content__item">
            <HashLink smooth to={"/#signup"}>
              Запис на сервіс
            </HashLink>
          </li>
        </ul>
      </div>
    </>
  );
}
