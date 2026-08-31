import useTheme from "@/context/ThemeContext";
import MagicBento from "../ui/MagicBento";

export default function TestimonialsSection() {
    const { theme, colors } = useTheme();

  return (
    <section id="test">

      <div className="max-w-375 grid place-content-center py-25 mx-auto">
      <h2 className="text-5xl mx-auto mb-12 leading-[normal] font-bold text-center">
        Testimonials
      </h2>
        <MagicBento
          theme={theme}
          colors={colors}
          textAutoHide={true}
          enableStars
          enableSpotlight
          enableBorderGlow={true}
          enableTilt
          enableMagnetism
          clickEffect
          spotlightRadius={480}
          particleCount={60}
          glowColor="235, 73, 45"
          disableAnimations={false}
        />
      </div>
    </section>
  );
}
