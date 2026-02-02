export default function Socials() {
  return (
    <>
      <div className="footer__socials socials">
        <h3 className="socials__title footer__title">Наші соц.мережі</h3>
        <ul className="socials__list socials">
          <li className="socials__item">
            <a
              href="https://www.instagram.com/antonblinda/"
              className="socials__link"
              target="_about"
            >
              Instagram
            </a>
          </li>
          <li className="socials__item">
            <a
              href="https://www.facebook.com/profile.php?id=61583011256645"
              className="socials__link"
              target="_about"
            >
              Facebook
            </a>
          </li>
          <li className="socials__item">
            <a href="tel:380676728066" className="socials__link">
              Tel: +380676728066
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
