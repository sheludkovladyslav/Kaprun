import "./Intro.css";
import { Section } from "../Section/Section";
import photo from "../../assets/intro/service.jpg";
export const Intro = () => {
  return (
    <Section img={photo} style={"intro"}>
      <p className="intro__category">Огляд</p>
      <h2 className="intro__title">Автосервіс «KAPRUN»</h2>
      <p className="intro__description">
        У нас ви можете придбати необхідні запчастини, а фахівці з досвідом
        допоможуть з ремонтом та обсулуговуванням вашого автомобіля.
      </p>
      <p className="intro_about">
        "Kaprun" — це якість, довговічність та надійність.
      </p>
      <a href="#enroll">Звернутися до сервісного партнера</a>
    </Section>
  );
};
