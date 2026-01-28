import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}

const Section = ({ id, title, children, className }: SectionProps) => {
  return (
    <section id={id} className={cn("mb-10", className)}>
      <h2 className="font-serif text-2xl font-semibold text-coffee-dark mb-4 pb-2 border-b border-latte">
        {title}
      </h2>
      <div className="text-foreground leading-relaxed">{children}</div>
    </section>
  );
};

export default Section;
