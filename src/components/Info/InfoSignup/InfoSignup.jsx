import "./InfoSignup.css";
export default function InfoSignup() {
  return (
    <>
      <section className="info__signup enroll">
        <div className="enroll__container">
          <h2 className="enroll__title ">Запис</h2>
          <p className="enroll__paragraph enroll__paragraph--info">
            Ми працюємо як за попереднім записом, так і приймаємо клієнтів у
            порядку живої черги — усе залежить від завантаженості сервісу на
            момент вашого візиту. Зателефонуйте або просто заїжджайте — завжди
            знайдемо можливість допомогти.
          </p>
          <p className="enroll__paragraph enroll__paragraph--time">
            Ми цінуємо ваш час і робимо все, щоб обслуговування було швидким,
            зручним і комфортним. Раді будемо бачити вас у нашому сервісі та
            подбати про ваш автомобіль з увагою і професіоналізмом.
          </p>
          <div className="btn__container enroll__button button">
            <a href="tel:380676728066">Записатись +380 (96) 950 39 90 </a>
          </div>
          <p className="enroll__paragraph enroll__paragraph--visit">
            Якщо ви не маєте запису і потребуєте термінової допомоги,
            зателефонуйте нам або завітайте за адресом вулиця Трускавецька, 90В,
            Борислав, Львівська область, Україна, 82300
          </p>
        </div>
      </section>
    </>
  );
}
