import navLogo from "../../assets/header/logo.svg";
import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <div className={`nav__logo logo`}>
      {/* <div className="logo__container">
        <img src={navLogo} alt="" className="logo__picture" />
      </div> */}
      <Link to={""} className="logo__text logo__text--footer">
        Kaprun
      </Link>
    </div>
  );
};
