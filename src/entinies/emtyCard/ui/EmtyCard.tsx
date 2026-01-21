import Button from "@/shared/button/ui/Button";
import scss from "./emtyCatd.module.scss"
const EmtyBasket = () => {
  return (
   <div className={scss.emtycard}>
            <img src="/basket.png" alt="img"/>
            <h2>Корзина пуста</h2>
            <p>Но это никогда не поздно исправить :)</p>
            <Button />
           </div>
  );
};

export default EmtyBasket;