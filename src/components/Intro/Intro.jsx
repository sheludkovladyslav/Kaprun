import "./Intro.css";
import { Section } from "../Section/Section";
import { HashLink } from "react-router-hash-link";
import photo from "../../assets/intro/service.jpg";
export const Intro = () => {
  return (
    <Section
      img={photo}
      style={"intro"}
      side={"right"}
      color={"sandy"}
      id={"intro"}
    >
      <p className="intro__category">Огляд</p>
      <h2 className="intro__title title" id="intro">
        Автосервіс «KAPRUN»
      </h2>
      <p className="intro__description">
        У нас ви можете придбати необхідні запчастини, а фахівці з досвідом
        допоможуть з ремонтом та обсулуговуванням вашого автомобіля.
      </p>
      <p className="intro__about">
        "Kaprun" — це якість, довговічність та надійність.
      </p>

      <div className="btn__container intro__button button">
        <HashLink smooth to={"/Info#enroll"} className="">
          Звернутися до сервісного партнера
        </HashLink>
      </div>
    </Section>
  );
};
