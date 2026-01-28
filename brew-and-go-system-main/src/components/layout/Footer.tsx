import { Coffee } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-latte bg-cream/50">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full hero-gradient">
              <Coffee className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-lg font-semibold text-coffee-dark">
              KopiKita
            </span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            Dokumentasi Sistem Pemesanan Coffee Shop
          </p>
          
          <p className="text-sm text-muted-foreground">
            © 2024 System Analysis Project
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
