import { HeroTypographic } from "@/components/v2/hero/hero-typographic";
import { LiveProjectsStrip } from "@/components/v2/live-projects-strip";
import { HomeSections } from "@/components/v2/home-sections";

export default function HomePage() {
  return (
    <main className="bg-[#F5F4EF] text-[#171717]">
      <HeroTypographic />
      <LiveProjectsStrip />
      <HomeSections />
    </main>
  );
}
