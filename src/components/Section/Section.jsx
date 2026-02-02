import "./Section.css";

export const Section = ({ children, style, img }) => {
  return (
    <section className={`${style} main__${style} section`}>
      <div className={`${style}__img--container img--container`}>
        <img
          src={img}
          alt="Зображення автосервісу Kaprun"
          className={`${style}__img img`}
        />
      </div>
      <div className={`${style}__container container`}>{children}</div>
    </section>
  );
};
