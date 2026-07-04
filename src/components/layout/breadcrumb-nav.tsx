import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

interface BreadcrumbItemData {
  label: string;
  href?: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItemData[];
}

/**
 * BreadcrumbNav — Consistent breadcrumb navigation used across inner pages.
 * Renders a chain of links ending with the current page (non-linked).
 *
 * Usage:
 *   <BreadcrumbNav
 *     items={[
 *       { label: "Home", href: "/" },
 *       { label: "Services", href: "/seo-services" },
 *       { label: "Local SEO" },
 *     ]}
 *   />
 */
export function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <span key={index} className="flex items-center gap-1.5">
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {isLast || !item.href ? (
                  <BreadcrumbPage className="text-brand-600 font-medium">
                    {item.label}
                  </BreadcrumbPage>
                ) : (
                  <BreadcrumbLink
                    asChild
                    className="text-muted-foreground hover:text-brand-600 transition-colors"
                  >
                    <Link href={item.href}>{item.label}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </span>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
