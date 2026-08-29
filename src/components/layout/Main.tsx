import AboutSection from "./AboutSection";
import MainSection from "./MainSection";
import StatisticsSection from "./StatisticsSection";

export default function Main() {
  return (
    <main className="overflow-hidden">
      <MainSection />
      <div className="max-w-375 *:min-h-screen mx-auto">
        <AboutSection />

        <StatisticsSection />
      </div>
    </main>
  );
}
