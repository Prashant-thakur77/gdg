import Footer from "./components/footer";
import { HomeFx } from "./components/home/fx/home-fx";
import { HomeHero } from "./components/home/sections/home-hero";
import { HomeAbout } from "./components/home/sections/home-about";
import { HomeUpcoming } from "./components/home/sections/home-upcoming";
import { HomeEvents } from "./components/home/sections/home-events";
import { HomeTeam } from "./components/home/sections/home-team";
import { HomeCta } from "./components/home/sections/home-cta";

export default function Home() {
  return (
    <>
      <HomeFx />
      <main className="relative bg-background">
        <HomeHero />
        <HomeAbout />
        <HomeUpcoming />
        <HomeEvents />
        <HomeTeam />
        <HomeCta />
      </main>
      <Footer />
    </>
  );
}
