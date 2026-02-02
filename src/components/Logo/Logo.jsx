import navLogo from "../../assets/header/logo.svg";
import { HashLink } from "react-router-hash-link";

export const Logo = () => {
  return (
    <div className={`nav__logo logo`}>
      {/* <div className="logo__container">
        <img src={navLogo} alt="" className="logo__picture" />
      </div> */}
      <HashLink smooth to={"/#intro"} className="logo__text logo__text--footer">
        Kaprun
      </HashLink>
    </div>
  );
};
