import { cn } from "@/lib/utils";

interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

const TableOfContents = ({ items, className }: TableOfContentsProps) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={cn("sticky top-24", className)}>
      <h4 className="font-serif text-lg font-semibold text-coffee-dark mb-4">
        Daftar Isi
      </h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className="text-sm text-muted-foreground hover:text-coffee-medium transition-colors text-left w-full py-1 px-3 rounded-md hover:bg-secondary"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
