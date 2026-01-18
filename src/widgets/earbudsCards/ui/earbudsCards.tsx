import { EarbudsCard } from "@/entinies/earbudsCard/ui/EarbudsCard";
import scss from "./EarbudsCards.module.scss";

export default function EarbudsCards() {
  return (
    <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
            <p>Наушники</p>
         <div className={scss.cards}>
             <EarbudsCard
            img="/image1.png"
            name="Apple BYZ S852I"
            price={2927}
            salePrice={3527}
            rating={4.7}
            sale={20}
          />
           <EarbudsCard
            img="/image2.png"
            name="Apple EarPods"
            price={2327}
            salePrice={3527}
            rating={4.5}
            sale={20}
          />
           <EarbudsCard
            img="/image1.png"
            name="Apple EarPods"
            price={2927}
            salePrice={3527}
            rating={4.5}
            sale={20}
          />
           <EarbudsCard
            img="/image1.png"
            name="Apple BYZ S852I"
            price={2927}
            salePrice={3527}
            rating={4.7}
            sale={20}
          />
           <EarbudsCard
            img="/image2.png"
            name="Apple EarPods"
            price={2327}
            salePrice={3527}
            rating={4.5}
            sale={20}
          />
           <EarbudsCard
            img="/image1.png"
            name="Apple EarPods"
            price={2927}
            salePrice={3527}
            rating={4.5}
            sale={20}
          />
         </div>
        </div>
      </div>
    </div>
  );
}
