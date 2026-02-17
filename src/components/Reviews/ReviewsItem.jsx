import "./ReviewsItem.css";

export default function ReviewsItem({ author, date, img, text, link }) {
  return (
    <li className="reviews__item review">
      <div className="review__container">
        <div className="review__img--container">
          <img
            src={img}
            alt="Фото користувача"
            className="review__img"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="review__info">
          <h3 className="review__author">{author}</h3>
          <p className="review__date">{date}</p>
        </div>
      </div>
      <p className="review__text">
        {text}
        <a
          href={link}
          target="_blank"
          className=" review__text review__text--accent"
        >
          Читати далі...
        </a>
      </p>
    </li>
  );
}
