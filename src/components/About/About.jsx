import { Section } from "../Section/Section";
import "./About.css";
import img from "../../assets/about/about.jpg";
import { HashLink } from "react-router-hash-link";

export default function About() {
  return (
    <>
      <Section
        img={img}
        style={"about"}
        side={"left"}
        color={"green"}
        id={"about"}
      >
        <h2 className="about__title title">Коротко про сервіс</h2>
        <p className="about__paragraph">
          Наш автосервіс розташований у місті Борислав та пропонує клієнтам
          комплексне обслуговування. Ми надаємо широкий спектр послуг та
          забезпечуємо професійний підхід до кожного клієнта. Наша команда
          сертифікованих майстрів гарантує високу якість робіт, сучасне
          діагностичне обладнання та індивідуальний підхід до кожного автом
        </p>
        <div className="btn__container about__button button">
          <HashLink smooth to={"/products#overview"}>
            Більше про послуги
          </HashLink>{" "}
        </div>
      </Section>
    </>
  );
}
