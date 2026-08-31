import GradualBlurMemo from "../ui/GradualBlur";
import AboutSection from "./AboutSection";
import MainSection from "./MainSection";
import StatisticsSection from "./StatisticsSection";
import TestimonialsSection from "./TestimonialsSection";

export default function Main() {
  return (
    <>
      <main className="overflow-hidden *:min-h-screen">
        <MainSection />
        <AboutSection />

        <StatisticsSection />

        <TestimonialsSection />
      </main>

      <GradualBlurMemo
        target="page"
        position="bottom"
        height="7rem"
        strength={2.7}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />
    </>
  );
}
