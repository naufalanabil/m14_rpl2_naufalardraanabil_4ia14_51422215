import { FileText, Database, GitBranch, Table2, ClipboardCheck, Users, ShoppingCart, CreditCard, Coffee } from "lucide-react";
import PageLayout from "@/components/layout/PageLayout";
import DocumentCard from "@/components/DocumentCard";
import { Button } from "@/components/ui/button";

const documents = [
  {
    title: "SRS",
    description: "Software Requirements Specification - Dokumen spesifikasi kebutuhan sistem secara lengkap",
    icon: FileText,
    href: "/srs",
  },
  {
    title: "SDD",
    description: "Software Design Document - Arsitektur dan desain teknis sistem",
    icon: GitBranch,
    href: "/sdd",
  },
  {
    title: "UML Diagram",
    description: "Use Case, Activity, Sequence, dan Class Diagram sistem",
    icon: Database,
    href: "/uml",
  },
  {
    title: "ERD",
    description: "Entity Relationship Diagram - Struktur database sistem",
    icon: Table2,
    href: "/erd",
  },
  {
    title: "Test Cases",
    description: "Dokumen pengujian untuk validasi fungsionalitas sistem",
    icon: ClipboardCheck,
    href: "/test-cases",
  },
];

const features = [
  {
    icon: Users,
    title: "Multi-Role Access",
    description: "Admin, Kasir, dan Pelanggan",
  },
  {
    icon: Coffee,
    title: "Menu Management",
    description: "Kelola menu minuman dengan mudah",
  },
  {
    icon: ShoppingCart,
    title: "Keranjang Belanja",
    description: "Tambah & kelola pesanan",
  },
  {
    icon: CreditCard,
    title: "Checkout & Pembayaran",
    description: "Proses transaksi yang aman",
  },
];

const Index = () => {
  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="container relative py-24 md:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <div className="animate-fade-up opacity-0">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-primary-foreground/90 text-sm mb-6">
                <Coffee className="h-4 w-4" />
                <span>System Analysis Documentation</span>
              </div>
            </div>
            
            <h1 className="animate-fade-up opacity-0 stagger-1 font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Sistem Pemesanan
              <br />
              <span className="text-caramel">Coffee Shop</span>
            </h1>
            
            <p className="animate-fade-up opacity-0 stagger-2 text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Dokumentasi lengkap untuk sistem pemesanan minuman berbasis web. 
              Dibuat sebagai panduan pengembangan oleh System Analyst.
            </p>
            
            <div className="animate-fade-up opacity-0 stagger-3 flex flex-wrap justify-center gap-4">
              <Button variant="accent" size="xl" asChild>
                <a href="#documents">Lihat Dokumentasi</a>
              </Button>
              <Button
                variant="outline"
                size="xl"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                Tentang Proyek
              </Button>
            </div>
          </div>
        </div>
        
        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="hsl(30, 25%, 97%)"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center mb-12 animate-fade-up opacity-0">
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mb-4">
              Fitur Utama Sistem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Sistem pemesanan online yang memungkinkan pelanggan memesan sebelum datang ke toko
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className={`animate-fade-up opacity-0 stagger-${index + 1} p-6 rounded-xl bg-card border border-latte text-center group hover:shadow-medium transition-all duration-300`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-coffee-medium mb-4 group-hover:hero-gradient group-hover:text-primary-foreground transition-all duration-300">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-16 bg-cream/30">
        <div className="container">
          <div className="text-center mb-12 animate-fade-up opacity-0">
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mb-4">
              Dokumentasi Sistem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Klik pada kartu untuk melihat detail masing-masing dokumentasi
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {documents.map((doc, index) => (
              <DocumentCard
                key={doc.title}
                {...doc}
                className={`animate-fade-up opacity-0 stagger-${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Actors Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="text-center mb-12 animate-fade-up opacity-0">
            <h2 className="font-serif text-3xl font-bold text-coffee-dark mb-4">
              Aktor Sistem
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tiga peran utama yang berinteraksi dengan sistem
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                role: "Admin",
                desc: "Mengelola menu minuman dan melihat laporan penjualan",
                tasks: ["Kelola Menu", "Lihat Laporan", "Manajemen Sistem"],
              },
              {
                role: "Kasir",
                desc: "Memproses pesanan dan menangani pembayaran",
                tasks: ["Proses Pesanan", "Terima Pembayaran", "Update Status"],
              },
              {
                role: "Pelanggan",
                desc: "Melihat menu, memesan, dan melakukan pembayaran",
                tasks: ["Lihat Menu", "Buat Pesanan", "Checkout"],
              },
            ].map((actor, index) => (
              <div
                key={actor.role}
                className={`animate-fade-up opacity-0 stagger-${index + 1} text-center p-8 rounded-2xl border border-latte bg-card hover:shadow-medium transition-all duration-300`}
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full hero-gradient flex items-center justify-center shadow-medium">
                  <Users className="h-10 w-10 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-coffee-dark mb-2">
                  {actor.role}
                </h3>
                <p className="text-muted-foreground mb-4">{actor.desc}</p>
                <ul className="space-y-2">
                  {actor.tasks.map((task) => (
                    <li
                      key={task}
                      className="text-sm text-foreground flex items-center justify-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-caramel" />
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Index;
