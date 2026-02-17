import navLogo from "../../assets/header/logo.png";
import { HashLink } from "react-router-hash-link";

export const Logo = () => {
  return (
    <div className={`nav__logo logo`}>
      <HashLink smooth to={"/#intro"} className="logo__text logo__text--footer">
        <div className="logo__container">
          <img
            src={navLogo}
            alt=""
            className="logo__picture"
            loading="lazy"
            decoding="async"
          />
        </div>
        Kaprun
      </HashLink>
    </div>
  );
};
