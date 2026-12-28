import { Hero } from "@/components/sections/Hero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeSkills } from "@/components/home/HomeSkills";
import { HomeProjects } from "@/components/home/HomeProjects";
import { HomeJourney } from "@/components/home/HomeJourney";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeWhyMe } from "@/components/home/HomeWhyMe";
import { HomeContactCta } from "@/components/home/HomeContactCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <HomeSkills />
      <HomeProjects />
      <HomeJourney />
      <HomeServices />
      <HomeWhyMe />
      <HomeContactCta />
    </>
  );
}
