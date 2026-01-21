import React from "react";
import navLogo from "../../assets/header/logo.svg";

export const Logo = () => {
  return (
    <div className={`nav__logo logo`}>
      {/* <div className="logo__container">
        <img src={navLogo} alt="" className="logo__picture" />
      </div> */}
      <a href="" className="logo__text logo__text--footer">
        Kaprun
      </a>
    </div>
  );
};
