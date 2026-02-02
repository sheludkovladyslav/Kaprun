import React from "react";
import { useRef } from "react";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { TbMenu2 } from "react-icons/tb";
import { IoCloseSharp } from "react-icons/io5";
import { Logo } from "../Logo/Logo";
import "./Header.css";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function Header() {
  const [isOpened, setOpened] = useState(false);

  const menu = useRef(null);

  const toggleModal = () => {
    menu.current.classList.toggle("menu__wrapper--active");

    setOpened((prevState) => !prevState);
  };

  const linkClicked = () => {
    menu.current.classList.remove("menu__wrapper--active");

    setOpened(false);
  };

  return (
    <nav className="nav">
      <div className="nav__container">
        <Logo></Logo>
        <div className="nav__menu menu">
          <div className="menu__wrapper" ref={menu}>
            <ul className="menu__list menu">
              <li className="menu__item">
                <HashLink smooth to="/#intro" onClick={linkClicked}>
                  Огляд
                </HashLink>
              </li>
              <li className="menu__item">
                <HashLink smooth to="/#about" onClick={linkClicked}>
                  Про сервіс
                </HashLink>
              </li>
              <li className="menu__item ">
                <Link to={"/Products"} onClick={linkClicked}>
                  Наші послуги
                </Link>
              </li>
              <li className="menu__item">
                <HashLink smooth to="/#reviews" onClick={linkClicked}>
                  Ваші відгуки
                </HashLink>
              </li>
            </ul>

            <ul className="menu__buttons">
              <li className="menu__item menu__button button">
                <HashLink smooth to={"/Info#signup"} onClick={linkClicked}>
                  Запис
                </HashLink>
              </li>
            </ul>
          </div>
          <div className="menu__open open">
            <button className="open__btn" onClick={toggleModal}>
              {isOpened ? <IoCloseSharp /> : <TbMenu2 />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
