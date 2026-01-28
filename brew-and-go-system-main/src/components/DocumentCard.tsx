import { Link } from "react-router-dom";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocumentCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  className?: string;
}

const DocumentCard = ({ title, description, icon: Icon, href, className }: DocumentCardProps) => {
  return (
    <Link
      to={href}
      className={cn(
        "group relative block overflow-hidden rounded-2xl border border-latte bg-card p-6 transition-all duration-300 hover:shadow-medium hover:border-coffee-light/30 hover:-translate-y-1",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-cream/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl hero-gradient shadow-soft group-hover:shadow-medium transition-shadow duration-300">
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        
        <h3 className="mb-2 font-serif text-xl font-semibold text-foreground group-hover:text-coffee-dark transition-colors">
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        
        <div className="mt-4 flex items-center gap-2 text-sm font-medium text-coffee-medium group-hover:text-accent transition-colors">
          <span>Lihat Detail</span>
          <svg
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
};

export default DocumentCard;
