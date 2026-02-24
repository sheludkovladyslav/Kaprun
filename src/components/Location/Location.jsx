import "./Location.css";

export default function Location() {
  return (
    <section
      className={`location main__location color__green section`}
      id="location"
    >
      <div
        className={`location__main--content main__content side__left color__green`}
      >
        <div className={`location__img--container img--container`}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.677039085233!2d23.441500396648866!3d49.28251659700929!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473a4ba307c74dfb%3A0xd8933c5d33f3946b!2z8J-nkeKAjfCflKfwn5ug77iP8J-al9CQ0LLRgtC-0YHQtdGA0LLRltGBINCR0L7RgNC40YHQu9Cw0LIgS2FwcnVuLCDRgdGC0L4sINGA0L7Qt9Cy0LDQuyDRgdGF0L7QtNC20LXQvdC90Y8sINCw0LLRgtC-0LfQsNC_0YfQsNGB0YLQuNC90LgsINC30LDQv9GA0LDQstC60LAg0LrQvtC90LTQuNGG0ZbQvtC90LXRgNGW0LI!5e0!3m2!1sen!2sca!4v1770004150798!5m2!1sen!2sca"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            className="map img"
          ></iframe>
        </div>
        <div className={`location__container container`}>
          <h2 className="location__title title">Де нас знайти?</h2>
          <p className="location__paragraph">
            м. Борислав, вулиця Трускавецька 90В, Львівська область
          </p>
          <div className="btn__container intro__button button">
            <a href="https://maps.app.goo.gl/WBv4rrPLUULx4g9p9" target="_blank">
              Знайти наш сервіс на мапі
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
