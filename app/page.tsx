import Header from "./components/Header";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import BentoGrid from "./components/BentoGrid";
import Stats from "./components/Stats";
   

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <TrustedBy />
     
<BentoGrid />
<Stats />
    </>
  );
}
