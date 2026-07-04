import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeMap = {
  sm: "max-w-3xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

/**
 * Container — Consistent width-constraining wrapper used across all pages.
 * Defaults to max-w-7xl (xl) to match the site-wide layout.
 *
 * Usage:
 *   <Container>...</Container>
 *   <Container size="md" className="text-center">...</Container>
 */
export function Container({
  children,
  className,
  as: Component = "div",
  size = "xl",
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full px-4 sm:px-6 lg:px-8", sizeMap[size], className)}
    >
      {children}
    </Component>
  );
}
