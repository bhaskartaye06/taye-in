import { About } from "@/components/sections/about/About";
import { BestWork } from "@/components/sections/best-work/BestWork";
import { Chat } from "@/components/sections/chat/Chat";
import { CurrentlyCooking } from "@/components/sections/cooking/CurrentlyCooking";
import { Hero } from "@/components/sections/hero/Hero";
import { LifeOOO } from "@/components/sections/life-ooo/LifeOOO";
import { OtherWork } from "@/components/sections/other-work/OtherWork";

export default function Home() {
  return (
    <main>
      <Hero />
      <CurrentlyCooking />
      <BestWork />
      <OtherWork />
      <About />
      <LifeOOO />
      <Chat />
    </main>
  );
}
