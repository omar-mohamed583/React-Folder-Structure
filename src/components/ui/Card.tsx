import type { CardProps } from "@/types/card.props";
import Button from "./Button";
import Particles from "./Particles";


export default function Card({
  title,
  description,
  imageUrl = "",
  children,
}: CardProps) {
  return (
    <div className="grid relative isolate grid-cols-subgrid gap-4 rounded-3xl p-6 bg-indigo-600/20 border border-indigo-600 transition-[background-color,box-shadow] duration-300 hover:bg-indigo-600/40 hover:shadow-[0_0_25px_18px_#4f39f683] shadow-indigo-600/20 overflow-clip not-first:z-10">
      <Particles
        particleColors={["#ffffff"]}
        particleCount={200}
        particleSpread={10}
        speed={0.2}
        particleBaseSize={100}
        moveParticlesOnHover
        alphaParticles={false}
        disableRotation={false}
        pixelRatio={1}
      />
      {imageUrl && (
        <img
          src={imageUrl}
          alt={`card image`}
          width="315"
          className="pointer-events-none"
          height="260"
        />
      )}

      <h3 className="text-2xl leading-[normal] text-center my-5 pointer-events-none">
        {title}
      </h3>

      <p className="text-lg text-[hsl(from_currentColor_h_s_l_/.8)] leading-[1.7] pointer-events-none">
        {description}
      </p>

      <p className="max-h-40 overflow-y-auto pointer-events-none mb-7 text-[hsl(from_currentColor_h_s_l_/.8)]">
        {children}
      </p>

      <Button
        children="Continue Reading"
        onClick={() => null}
        variant="secondary"
      />
    </div>
  );
}
