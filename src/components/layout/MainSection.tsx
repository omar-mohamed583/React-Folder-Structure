import Button from "../ui/Button";
import MagicRings from "../ui/MagicRings";
import useTheme from "@/context/ThemeContext";

export default function MainSection() {
  const { theme } = useTheme();
  return (
    <section
      className="min-h-screen relative first:z-0 grid [grid-template-areas:'stack'] *:[grid-area:stack]"
      id="hero"
    >
      <MagicRings
        color={theme === "dark" ? "#A855F7" : "#BF5000"}
        colorTwo={theme === "dark" ? "#6366F1" : "#A84200"}
        ringCount={6}
        speed={1}
        attenuation={10}
        lineThickness={2}
        baseRadius={0.35}
        radiusStep={0.1}
        scaleRate={0.1}
        opacity={1}
        blur={0}
        noiseAmount={0.1}
        rotation={0}
        ringGap={1.5}
        fadeIn={0.7}
        fadeOut={0.5}
        followMouse={false}
        mouseInfluence={0.2}
        hoverScale={1.2}
        parallax={0.05}
        clickBurst={false}
      />

      <div className="pt-45 px-13 relative z-10 gap-10 flex flex-col max-w-fit [&>button]:max-w-fit backdrop-blur-[1px]">
        <h2 className="lg:text-5xl text-3xl leading-[normal] font-semibold max-w-170">
          Ready to get job-ready and build real-world experience?
        </h2>

        <Button
          variant="primary"
          onClick={() => null}
        >
          Start Now
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
          >
            <path d="m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z" />
          </svg>
        </Button>
      </div>
    </section>
  );
}
