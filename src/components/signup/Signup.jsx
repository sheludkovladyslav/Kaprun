import { Section } from "../Section/Section";
import "./Signup.css";
import img from "../../assets/signup/signup.jpg";
import { HashLink } from "react-router-hash-link";

export default function Signup() {
  return (
    <>
      <Section
        style={"signup"}
        img={img}
        side={"left"}
        color={"green"}
        id={"signup"}
      >
        <h3 className="signup__about">
          Оформіть можливість в безпроблемний ремонт!
        </h3>
        <h2 className="signup__title title">Записатися на сервіс</h2>
        <p className="signup__paragraph">
          Підкорюйте дорогу з комфортом і насолодою. Разом з автосервісом
          Kaprun.
        </p>
        <div className="btn__container intro__button button">
          <HashLink smooth to={"/Info#signup"}>
            Записатись до Kaprun
          </HashLink>
        </div>
      </Section>
    </>
  );
}
