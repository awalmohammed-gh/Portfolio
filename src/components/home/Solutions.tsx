import { LuLayoutGrid, LuLayers3, LuShoppingCart } from "react-icons/lu";
import Container from "@/components/ui/Container";
import HomeSectionHeader from "./HomeSectionHeader";
import styles from "./home.module.css";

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
    <section aria-labelledby="solutions" className="border-t border-line py-16 sm:py-24">
      <Container>
        <HomeSectionHeader
          id="solutions"
          index="02"
          label="Solutions"
          title="Solutions I build"
          description="Practical, business-focused software solutions that help you work smarter, serve customers better, and grow with confidence."
        />
        <div className={`${styles.solutions} reveal mt-12`}>
          {solutions.map(({ title, description, icon: Icon }, index) => (
            <article key={title} className={styles.solution}>
              <span aria-hidden="true" className={styles.solutionNumber}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.solutionIcon}>
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <h3 className="mt-8 text-xl leading-tight font-bold tracking-[-0.03em] text-fg sm:text-2xl">{title}</h3>
              <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-muted sm:text-base">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
