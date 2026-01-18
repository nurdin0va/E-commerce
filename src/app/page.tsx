import EarbudsCards from "@/widgets/earbudsCards/ui/earbudsCards";
import Footer from "@/widgets/footer/ui/Footer";
import Header from "@/widgets/header/ui/Header";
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
