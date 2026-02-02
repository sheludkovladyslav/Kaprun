import { Section } from "../Section/Section";
import "./Reviews.css";
import img from "./../../assets/reviews/reviews.jpg";
import authorImgFirst from "../../assets/reviews/ReviewsItem/user1.png";
import authorImgSecond from "../../assets/reviews/ReviewsItem/user2.png";
import authorImgThird from "../../assets/reviews/ReviewsItem/user3.png";
import authorImgFourth from "../../assets/reviews/ReviewsItem/user4.png";

import ReviewsItem from "./ReviewsItem";
export default function Reviews() {
  return (
    <>
      <Section
        id={"reviews"}
        side={"right"}
        style={"reviews"}
        color={"sandy"}
        img={img}
      >
        <h2 className="reviews__title title">Ваші Відгуки</h2>
        <ul className="reviews__list reviews">
          <ReviewsItem
            author={"Олександр Ф."}
            date={"6 Місяців тому"}
            img={authorImgFirst}
            link={"https://maps.app.goo.gl/hVLSMhmLUy3i6A8X9"}
            text={
              "Супер сервіс. Я сам військовий, тут вперше, бо не місцевий. Працівники СТО, зробили авто швидко, оперативно та якісно. "
            }
          />
          <ReviewsItem
            author={"Alex Laz"}
            date={"9 Місяців тому"}
            img={authorImgSecond}
            link={"https://maps.app.goo.gl/zqVSGUyEr5uMWB4n7"}
            text={
              "Довго шукав надійний сервіс, і нарешті знайшов! Професіонали своєї справи – не просто ремонтують, а й пояснюють, що і чому потрібно зробити. "
            }
          />
          <ReviewsItem
            author={"Олексій Слизун"}
            date={"9 Місяців тому"}
            img={authorImgThird}
            link={"https://maps.app.goo.gl/D2ZcZsfnzAaHoe4L8"}
            text={
              "Швидко, якісно та доступно. Давно обслуговуюся тут, і завжди впевнений у результаті. Роблять все акуратно, використовують якісні запчастини, а ціни приємно дивують."
            }
          />
          <ReviewsItem
            author={"Лідія Громико"}
            date={"10 Місяців тому"}
            img={authorImgFourth}
            link={"https://maps.app.goo.gl/aNYiRrBP3g5DNYVw8"}
            text={`Добрий вечір. Дуже вдячний Антону за доброзичливе ставлення. У моєму випадку так трапилося, що "здох" акумулятор, коли ми виїхали на оглядову  `}
          />
        </ul>

        <div className="btn__container reviews__button button">
          <a
            href="https://www.google.com/maps/place/%F0%9F%A7%91%E2%80%8D%F0%9F%94%A7%F0%9F%9B%A0%EF%B8%8F%F0%9F%9A%97%D0%90%D0%B2%D1%82%D0%BE%D1%81%D0%B5%D1%80%D0%B2%D1%96%D1%81+%D0%91%D0%BE%D1%80%D0%B8%D1%81%D0%BB%D0%B0%D0%B2+Kaprun,+%D1%81%D1%82%D0%BE,+%D1%80%D0%BE%D0%B7%D0%B2%D0%B0%D0%BB+%D1%81%D1%85%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F,+%D0%B0%D0%B2%D1%82%D0%BE%D0%B7%D0%B0%D0%BF%D1%87%D0%B0%D1%81%D1%82%D0%B8%D0%BD%D0%B8,+%D0%B7%D0%B0%D0%BF%D1%80%D0%B0%D0%B2%D0%BA%D0%B0+%D0%BA%D0%BE%D0%BD%D0%B4%D0%B8%D1%86%D1%96%D0%BE%D0%BD%D0%B5%D1%80%D1%96%D0%B2/@49.2825167,23.4437964,17z/data=!4m8!3m7!1s0x473a4ba307c74dfb:0xd8933c5d33f3946b!8m2!3d49.2825132!4d23.4463713!9m1!1b1!16s%2Fg%2F11vtb8p9vv?entry=ttu&g_ep=EgoyMDI2MDEyOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
          >
            Залишити відгук
          </a>
        </div>
      </Section>
    </>
  );
}
