import React from "react";
import { useRef } from "react";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { TbMenu2 } from "react-icons/tb";
import { IoCloseSharp } from "react-icons/io5";
import { Logo } from "../Logo/Logo";
import "./Header.css";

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
      <div className="nav__container container">
        <Logo></Logo>
        <div className="nav__menu menu">
          <div className="menu__wrapper" ref={menu}>
            <ul className="menu__list menu">
              <li className="menu__item">
                <a href="" onClick={linkClicked}>
                  Огляд
                </a>
              </li>
              <li className="menu__item">
                <a href="" onClick={linkClicked}>
                  Про сервіс
                </a>
              </li>
              <li className="menu__item ">
                <a href="" onClick={linkClicked}>
                  Наші послуги
                </a>
              </li>
              <li className="menu__item">
                <a href="" onClick={linkClicked}>
                  Ваші відгуки
                </a>
              </li>
            </ul>

            <ul className="menu__buttons">
              <li className="menu__item menu__button button">
                <a href="" onClick={linkClicked} className="">
                  Запис
                </a>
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
