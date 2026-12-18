import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";
import StartCheckCard from "@/components/home/start-check-card";
import HowItWorks from "@/components/home/how-it-works";

export default function Home() {
  return (
    <div className="site home-page">
      <SiteHeader home />
      <main>
        <h1>Поймите условия аренды<br /> до подписания</h1>
        <p className="home-description">
          После входа в RentScan вы сможете получать объяснения пунктов договора простым языком.
          Пока доступен редактор черновика.
        </p>
        <StartCheckCard />
        <HowItWorks />
      </main>
      <SiteFooter />
    </div>
  );
}
