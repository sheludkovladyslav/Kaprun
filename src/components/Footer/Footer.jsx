import "./Footer.css";
import img from "../../assets/footer/flagUkraine.png";
import Navigation from "./navigation/Navigation";
import Content from "./content/Content";
import Socials from "./socials/socials";

export default function Footer() {
  return (
    <>
      <div className="footer__container">
        <Navigation></Navigation>
        <Content></Content>
        <Socials></Socials>

        <div className="footer__img--container">
          <img src={img} alt="" className="footer__img" />
        </div>
      </div>
    </>
  );
}
