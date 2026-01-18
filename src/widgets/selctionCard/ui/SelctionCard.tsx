import { Cards } from "@/entinies/cards/Cards";
import scss from "./SelctionCard.module.scss";

export default function SelctionCard() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
          <p>Чехлы</p>
<div className={scss.cards}>
              <Cards img="/iphone1.png" title="Стеклянные"/>
            <Cards img="/iphone2.png" title="Силиконовые"/>
            <Cards img="/iphone3.png" title="Кожаные"/>
</div>
        </div>
      </div>
    </div>
  );
}