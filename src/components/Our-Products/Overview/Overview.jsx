import { Section } from "../../Section/Section";
import img from "../../../assets/signup/signup.jpg";
import "./Overview.css";

export default function Overview() {
  return (
    <>
      <Section
        style={"overview"}
        img={img}
        side={"right"}
        id={"overview"}
        color={"sandy"}
      >
        <div className="overview__ours">
          <h2 className="overview__title title">Наші послуги</h2>
          <p className="overview__paragraph">
            Ми пропонуємо повний спектр послуг для надійної та безпечної роботи
            вашого автомобіля.
          </p>
          <p className="overview__paragraph--second">
            Наша команда досвідчених спеціалістів працює з сучасним обладнанням
            та високими стандартами якості — від швидкого технічного огляду до
            ремонту та вибору запчастин.
          </p>
        </div>

        <div className="overview__available">
          <h2 className="overview__title title">Доступні послуги</h2>
          <p className="overview__paragraph">
            Наші послуги доступні за попереднім записом або приїздом на сервіс,
            залежно від поточної завантаженості. Ми завжди прагнемо знайти для
            вас найзручніший час і виконати роботи максимально оперативно.
          </p>
          <p className="overview__paragraph--second">
            Будемо раді бачити вас у нашому автосервісі та допомогти з будь-яким
            обслуговуванням чи ремонтом із переліку нижче.
          </p>
        </div>
      </Section>
    </>
  );
}
