import { EarbudsCard } from "@/entinies/earbudsCard/ui/EarbudsCard";
import scss from "./WirelessEarbuds.module.scss";

export default function WirelessEarbuds() {
  return (
  <div className={scss.container}>
      <div className="container">
        <div className={scss.mainContainer}>
            <p>Беспроводные наушники</p>
         <div className={scss.cards}>
             <EarbudsCard
            img="/image7.png"
            name="Apple AirPods"
            price={2927}
            salePrice={3527}
            rating={4.7}
            sale={20}
          />
           <EarbudsCard
            img="/image8.png"
            name="GERLAX GH-04"
            price={2327}
            salePrice={3527}
            rating={4.5}
            sale={20}
          />
           <EarbudsCard
            img="/image9.png"
            name="BOROFONE BO4"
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