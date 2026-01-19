import EarbudsCards from "@/widgets/earbudsCards/ui/earbudsCards"; 
import Hero from "@/entinies/hero/ui/Hero";
import SelctionCard from "@/widgets/selctionCard/ui/SelctionCard";
import WirelessEarbuds from "@/entinies/wirelessEarbuds/ui/WirelessEarbuds";


export default function Home() {
return (
   <div>
        <Hero />
        <SelctionCard />
        <EarbudsCards />
        <WirelessEarbuds />
        
    </div>
)
}
