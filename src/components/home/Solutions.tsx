import { LuLayoutGrid, LuLayers3, LuShoppingCart } from "react-icons/lu";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const solutions = [
  {
    title: "Business automation",
    description: "Streamline operations, reduce manual work, and improve efficiency with custom software.",
    icon: LuLayers3,
  },
  {
    title: "Digital commerce",
    description: "Build modern, secure, and scalable e-commerce solutions that help you sell and grow online.",
    icon: LuShoppingCart,
  },
  {
    title: "Management systems",
    description: "Custom systems to manage people, assets, bookings, and key business processes in one place.",
    icon: LuLayoutGrid,
  },
];

export default function Solutions() {
  return (
    <section aria-labelledby="solutions" className="pt-12 pb-4 sm:pt-16">
      <Container>
        <SectionHeading
          compact
          id="solutions"
          title="Solutions I build"
          description="Practical, business-focused software solutions that help you work smarter, serve customers better, and grow with confidence."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {solutions.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-2xl border border-line bg-linear-to-br from-surface to-accent-soft/50 p-5 shadow-card"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-2 text-xl leading-tight font-semibold tracking-tight">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
