import { Preloader } from "@/components/site/Preloader";
import { Hero } from "@/components/home/Hero";
import { Steps } from "@/components/home/Steps";
import { Destinations } from "@/components/home/Destinations";
import { Ways } from "@/components/home/Ways";
import { Why } from "@/components/home/Why";
import { Partners } from "@/components/home/Partners";
import { HelpCloud } from "@/components/home/HelpCloud";
import { TravelHub } from "@/components/home/TravelHub";
import { Suspense } from "react";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/images/opt/hero-bg-1280.webp"
        imageSrcSet="/images/opt/hero-bg-640.webp 640w, /images/opt/hero-bg-1280.webp 1280w, /images/opt/hero-bg-1920.webp 1920w"
        imageSizes="100vw"
      />
      <Preloader />
      <Hero />
      <Steps />
      <Destinations />
      <Ways />
      <Suspense fallback={null}><TravelHub /></Suspense>
      <Why />
      <Partners />
      <HelpCloud />
    </>
  );
}
