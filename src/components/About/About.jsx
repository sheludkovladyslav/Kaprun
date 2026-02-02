import { Section } from "../Section/Section";
import "./About.css";
import img from "../../assets/about/about.jpg";

export default function About() {
  return (
    <>
      <Section img={img} style={"about"} side={"left"}>
        <h2 className="about__title title">Коротко про сервіс</h2>
        <p className="about__paragraph">
          Наш автосервіс розташований у місті Борислав та пропонує клієнтам
          комплексне обслуговування. Ми надаємо широкий спектр послуг та
          забезпечуємо професійний підхід до кожного клієнта. Наша команда
          сертифікованих майстрів гарантує високу якість робіт, сучасне
          діагностичне обладнання та індивідуальний підхід до кожного автом
        </p>
        <div className="btn__container about__button button">
          <a href="#enroll" className="">
            До наших послуг
          </a>
        </div>{" "}
      </Section>
    </>
  );
}
