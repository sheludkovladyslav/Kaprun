import { Section } from "../Section/Section";
import "./Products.css";
import img from "../../assets/products/available-products.jpg";
import { HashLink } from "react-router-hash-link";

export default function Products() {
  return (
    <>
      <Section
        img={img}
        side={"right"}
        style={"products"}
        color={"sandy"}
        id={"available-products"}
      >
        <p className="products__about">
          Вирушайте в технічну подорож разом з Kaprun
        </p>
        <h2 className="products__title title">Доступні послуги</h2>
        <ul className="products__list products">
          <li className="produts__item">
            Технічне обслуговування та діагностика;
          </li>
          <li className="produts__item">Шиномонтаж та розвал сходження;</li>
          <li className="produts__item">
            Обслуговування та заміна акумуляторів;
          </li>
          <li className="produts__item">Ремонт і заправка кондиціонерів;</li>
          <li className="produts__item">Послуги електрика;</li>
          <li className="produts__item">Заміна масла та інші.</li>
        </ul>

        <div className="btn__container products__button button">
          <HashLink smooth to={"/Products#overview"}>
            Більше про послуги
          </HashLink>
        </div>
      </Section>
    </>
  );
}
