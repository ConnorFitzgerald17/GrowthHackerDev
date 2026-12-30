import type { FaqItem } from "@/lib/structured-data";

export function Faq({
  items,
  heading = "Frequently asked questions",
  className = "ghd-section",
}: {
  items: FaqItem[];
  heading?: string;
  className?: string;
}) {
  if (items.length === 0) {
    return null;
  }
  return (
    <section className={`${className} ghd-faq border-t-2 border-foreground pt-5`}>
      <h2 className="ghd-section-title mb-3">{heading}</h2>
      {items.map((item) => (
        <details key={item.question} open>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
