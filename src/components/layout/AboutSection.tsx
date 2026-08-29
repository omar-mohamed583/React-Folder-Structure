import Card from "../ui/Card";
import type { CardContent } from "@/types/cardContent";

export default function AboutSection() {
  const cardsContent: CardContent[] = [
    {
      id: crypto.randomUUID(),
      title: "+300 Engineers Trained",
      description:
        "Rigorous, hands-on mentorship programs simulating high-pressure production environments found in top-tier tech companies.",
      imageUrl: "",
      children: "Alumni currently working at FAANG and fast-growing startups.",
    },
    {
      id: crypto.randomUUID(),
      title: "98% Placement Rate",
      description:
        "Our graduates transition smoothly into full-time software engineering roles thanks to our enterprise-grade curriculum.",
      imageUrl: "",
      children: "Average salary increase of 140% post-program.",
    },
    {
      id: crypto.randomUUID(),
      title: "Enterprise Architecture",
      description:
        "Engineers build scalable microservices, handle CI/CD pipelines, and manage real client-facing production loads.",
      imageUrl: "",
      children: "Focus on System Design, Clean Code, and Agile Delivery.",
    },
  ];
  return (
    <section className="grid content-center py-10 overflow-clip">
      <div className="max-w-375 grid grid-cols-[repeat(auto-fit,minmax(auto,min(90%,22rem)))] mx-auto gap-10 justify-center">
        {cardsContent.map((card) => (
          <Card
            key={card.id}
            description={card.description}
            title={card.title}
          >
            <span>{card.children}</span>
          </Card>
        ))}
      </div>
    </section>
  );
}
