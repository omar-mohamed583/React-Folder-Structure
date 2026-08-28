import type { CardProps } from "@/types/card.props";

export default function Card({
  title,
  description,
  imageUrl = "",
  children,
}: CardProps) {
  return (
    <div className="grid gap-4 rounded-xl">
      <img
        src={imageUrl}
        alt={`card image`}
      />

      <h3>{title}</h3>

      <p>{description}</p>

      <p>{children}</p>
    </div>
  );
}
