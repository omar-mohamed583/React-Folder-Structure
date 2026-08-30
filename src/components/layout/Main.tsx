import AboutSection from "./AboutSection";
import MainSection from "./MainSection";
import StatisticsSection from "./StatisticsSection";
import TestimonialsSection from "./TestimonialsSection";

export default function Main() {
  return (
    <main className="overflow-hidden *:min-h-screen">
      <MainSection />
        <AboutSection />

        <StatisticsSection />

        <TestimonialsSection />
    </main>
  );
}
