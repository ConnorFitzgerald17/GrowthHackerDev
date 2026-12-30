import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 sm:mb-10">
      <ol className="flex items-center gap-x-2 text-sm text-muted">
        {[{ label: "Home", href: "/" }, ...items].map((item, index) => {
          const current = index === items.length;

          return (
            <li
              key={index}
              className={`flex items-center gap-2 ${current ? "min-w-0" : "min-w-0 shrink-0 max-w-[48%]"}`}
            >
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.href && !current ? (
                <Link href={item.href} className="ghd-link">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={current ? "page" : undefined} className="truncate text-foreground">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
