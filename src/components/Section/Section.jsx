import "./Section.css";

export const Section = ({
  children,
  style,
  img,
  side,
  color,
  id,
  isService,
}) => {
  return (
    <section
      className={`${style} main__${style} color__${color} section`}
      id={id}
    >
      <div
        className={`${style}__main--content main__content side__${side} color__${color} `}
      >
        <div
          className={`${style}__img--container img--container ${isService}__img--container`}
        >
          <img
            src={img}
            alt="Зображення автосервісу Kaprun"
            className={`${style}__img img`}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className={`${style}__container container`}>{children}</div>
      </div>
    </section>
  );
};
