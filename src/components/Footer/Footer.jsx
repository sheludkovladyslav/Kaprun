import "./Footer.css";
import img from "../../assets/footer/flagUkraine.png";
import Navigation from "./navigation/Navigation";
import Content from "./content/Content";
import Social from "./Social/Social";

export default function Footer() {
  return (
    <>
      <div className="footer__container">
        <Navigation></Navigation>
        <Content></Content>
        <Social></Social>

        <div className="footer__img--container">
          <img
            src={img}
            alt=""
            className="footer__img"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </>
  );
}
