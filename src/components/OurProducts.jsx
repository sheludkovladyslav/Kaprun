import Overview from "./Our-Products/Overview/Overview";
import ServiceTemplate from "./Our-Products/ServiceTemplate/ServiceTemplate";
import imageAc from "../assets/ourServices/imageAc.jpg";
import imageDiagnostic from "../assets/ourServices/imageDiagnostic.jpg";
import imageElectric from "../assets/ourServices/imageElectric.jpg";
import imageService from "../assets/ourServices/imageService.jpg";
import imageTyres from "../assets/ourServices/imageTyres.jpg";

export default function OurProducts() {
  return (
    <>
      <Overview></Overview>

      <ServiceTemplate
        img={imageTyres}
        style="tyres"
        id="tyres"
        color="green"
        side="left"
        data={{
          title: "Шиномонтаж та розвал сходження",
          list: [
            "Монтаж/Демонтаж шин",
            "Балансування коліс",
            "Ремонт проколів і пошкоджених шин",
            "Сезонна заміна колес",
            "Розвал-сходження",
            "Регулювання кутів установки коліс",
            "Перевірка геометрії підвіски",
          ],
        }}
      ></ServiceTemplate>

      <ServiceTemplate
        img={imageDiagnostic}
        style="diagnostic"
        id="diagnostic"
        color="sandy"
        side="right"
        data={{
          title: "Діагностика",
          list: [
            "Комп'ютерна діагностика авто",
            "Діагностика ходової частини",
            "Діагностика двигуна",
            "Діагностика електронних систем",
            "Перевірка систем запалювання",
            "Перевірка витоків рідин і технічних станів",
          ],
        }}
      ></ServiceTemplate>

      <ServiceTemplate
        img={imageAc}
        style="climate"
        id="climate"
        color="green"
        side="left"
        data={{
          title: "Кондиціонер і клімат система",
          list: [
            "Заправка та обслуговування кондиціонера",
            "Діагностика системи кондиціювання",
            "Ремонт компресора кондиціонера",
            "Заміна фільтра салону",
          ],
        }}
      ></ServiceTemplate>

      <ServiceTemplate
        img={imageElectric}
        style="electric"
        id="electric"
        color="sandy"
        side="right"
        data={{
          title: "Послуги електрика",
          list: [
            "Перевірка та заміна акумуляторів",
            "Встановлення додаткового обладнання (світло, парктроніки, камери тощо)",
            "Інші послуги електрика",
          ],
        }}
      ></ServiceTemplate>

      <ServiceTemplate
        img={imageService}
        style="service"
        id="service"
        color="green"
        side="left"
        data={{
          title: "Технічне обслуговування",
          list: [
            "Планове ТО",
            "Заміна рідин (гальмівної, охолоджуючої, трансмісійної)",
            "Перевірка всіх вузлів перед поїздкою або після сезону",
            "Підготовка автомобіля до зими/літа",
          ],
        }}
      ></ServiceTemplate>
    </>
  );
}
