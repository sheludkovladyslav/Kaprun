import "./ServiceTemplate.css";
import { Section } from "../../Section/Section";
import { HashLink } from "react-router-hash-link";

export default function ServiceTemplate({ img, style, id, side, color, data }) {
  return (
    <>
      <Section
        img={img}
        style={style}
        color={color}
        id={id}
        side={side}
        isService={"service"}
      >
        <h2 className="service__title title">{data.title}</h2>
        <ul className="service__list">
          {data.list.map((item, index) => {
            return (
              <li key={index} className="service__item">
                {item}
              </li>
            );
          })}
        </ul>

        <div className="btn__container intro__button button">
          <HashLink smooth to={"/Info#signup"}>
            Записатись до Kaprun
          </HashLink>
        </div>
      </Section>
    </>
  );
}
