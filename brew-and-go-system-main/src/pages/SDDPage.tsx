import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
import DataTable from "@/components/DataTable";

const tocItems = [
  { id: "arsitektur", label: "1. Arsitektur Sistem" },
  { id: "komponen", label: "2. Deskripsi Komponen" },
  { id: "data-design", label: "3. Data Design" },
  { id: "interface-design", label: "4. Interface Design" },
  { id: "security", label: "5. Security Design" },
];

const SDDPage = () => {
  return (
    <PageLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-coffee-dark mb-4">
            Software Design Document
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dokumen desain teknis untuk Sistem Pemesanan Minuman Coffee Shop KopiKita
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_250px] gap-12">
          <div className="order-2 lg:order-1">
            {/* Section 1: Arsitektur */}
            <Section id="arsitektur" title="1. Arsitektur Sistem">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">1.1 Arsitektur Overview</h3>
                  <p className="text-muted-foreground mb-4">
                    Sistem KopiKita menggunakan arsitektur <strong>Three-Tier Architecture</strong> yang 
                    terdiri dari Presentation Layer, Business Logic Layer, dan Data Layer.
                  </p>
                  
                  <div className="p-6 rounded-xl bg-cream border border-latte">
                    <div className="space-y-4">
                      <div className="p-4 rounded-lg hero-gradient text-primary-foreground text-center">
                        <p className="font-semibold">Presentation Layer</p>
                        <p className="text-sm opacity-80">React.js + Tailwind CSS</p>
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-coffee-light" />
                      </div>
                      <div className="p-4 rounded-lg bg-coffee-light text-primary-foreground text-center">
                        <p className="font-semibold">Business Logic Layer</p>
                        <p className="text-sm opacity-80">Node.js + Express.js</p>
                      </div>
                      <div className="flex justify-center">
                        <div className="w-0.5 h-8 bg-coffee-light" />
                      </div>
                      <div className="p-4 rounded-lg bg-secondary text-secondary-foreground text-center">
                        <p className="font-semibold">Data Layer</p>
                        <p className="text-sm">PostgreSQL / Supabase</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">1.2 Technology Stack</h3>
                  <DataTable
                    headers={["Layer", "Teknologi", "Keterangan"]}
                    rows={[
                      ["Frontend", "React.js", "Library untuk membangun user interface"],
                      ["Styling", "Tailwind CSS", "Utility-first CSS framework"],
                      ["Backend", "Node.js + Express", "Server-side JavaScript runtime"],
                      ["Database", "PostgreSQL", "Relational database management system"],
                      ["Authentication", "JWT", "JSON Web Token untuk autentikasi"],
                      ["Hosting", "Vercel / Supabase", "Cloud hosting platform"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 2: Komponen */}
            <Section id="komponen" title="2. Deskripsi Komponen">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">2.1 Frontend Components</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { name: "AuthModule", desc: "Menangani login, register, dan logout" },
                      { name: "MenuModule", desc: "Menampilkan katalog menu minuman" },
                      { name: "CartModule", desc: "Mengelola keranjang belanja" },
                      { name: "CheckoutModule", desc: "Proses checkout dan pembayaran" },
                      { name: "AdminModule", desc: "Panel admin untuk manajemen" },
                      { name: "ReportModule", desc: "Menampilkan laporan penjualan" },
                    ].map((comp) => (
                      <div key={comp.name} className="p-4 rounded-lg border border-latte bg-card">
                        <h4 className="font-semibold text-coffee-dark">{comp.name}</h4>
                        <p className="text-sm text-muted-foreground">{comp.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">2.2 Backend Services</h3>
                  <DataTable
                    headers={["Service", "Endpoint Base", "Fungsi"]}
                    rows={[
                      ["AuthService", "/api/auth", "Autentikasi dan otorisasi pengguna"],
                      ["MenuService", "/api/menu", "CRUD operasi untuk menu"],
                      ["OrderService", "/api/orders", "Manajemen pesanan"],
                      ["PaymentService", "/api/payments", "Proses pembayaran"],
                      ["ReportService", "/api/reports", "Generate laporan penjualan"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 3: Data Design */}
            <Section id="data-design" title="3. Data Design">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">3.1 Database Schema</h3>
                  <p className="text-muted-foreground mb-4">
                    Sistem menggunakan database relasional dengan tabel-tabel berikut:
                  </p>
                  
                  <div className="space-y-4">
                    <div className="p-4 rounded-lg border border-latte bg-cream">
                      <h4 className="font-semibold text-coffee-dark mb-2">Tabel: users</h4>
                      <DataTable
                        headers={["Kolom", "Tipe Data", "Keterangan"]}
                        rows={[
                          ["id", "UUID", "Primary Key"],
                          ["email", "VARCHAR(255)", "Email pengguna (unique)"],
                          ["password", "VARCHAR(255)", "Password terenkripsi"],
                          ["name", "VARCHAR(100)", "Nama lengkap"],
                          ["role", "ENUM", "admin, kasir, pelanggan"],
                          ["created_at", "TIMESTAMP", "Waktu pembuatan akun"],
                        ]}
                      />
                    </div>

                    <div className="p-4 rounded-lg border border-latte bg-cream">
                      <h4 className="font-semibold text-coffee-dark mb-2">Tabel: menu_items</h4>
                      <DataTable
                        headers={["Kolom", "Tipe Data", "Keterangan"]}
                        rows={[
                          ["id", "UUID", "Primary Key"],
                          ["name", "VARCHAR(100)", "Nama minuman"],
                          ["description", "TEXT", "Deskripsi minuman"],
                          ["price", "DECIMAL(10,2)", "Harga"],
                          ["category_id", "UUID", "Foreign Key ke categories"],
                          ["image_url", "VARCHAR(500)", "URL gambar minuman"],
                          ["is_available", "BOOLEAN", "Status ketersediaan"],
                        ]}
                      />
                    </div>

                    <div className="p-4 rounded-lg border border-latte bg-cream">
                      <h4 className="font-semibold text-coffee-dark mb-2">Tabel: orders</h4>
                      <DataTable
                        headers={["Kolom", "Tipe Data", "Keterangan"]}
                        rows={[
                          ["id", "UUID", "Primary Key"],
                          ["user_id", "UUID", "Foreign Key ke users"],
                          ["total_amount", "DECIMAL(10,2)", "Total harga pesanan"],
                          ["status", "ENUM", "pending, processing, completed, cancelled"],
                          ["payment_method", "VARCHAR(50)", "Metode pembayaran"],
                          ["created_at", "TIMESTAMP", "Waktu pemesanan"],
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Section 4: Interface Design */}
            <Section id="interface-design" title="4. Interface Design">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">4.1 API Endpoints</h3>
                  <DataTable
                    headers={["Method", "Endpoint", "Deskripsi", "Auth"]}
                    rows={[
                      ["POST", "/api/auth/register", "Registrasi pengguna baru", "No"],
                      ["POST", "/api/auth/login", "Login pengguna", "No"],
                      ["GET", "/api/menu", "Mendapatkan daftar menu", "No"],
                      ["POST", "/api/menu", "Menambah menu baru", "Admin"],
                      ["PUT", "/api/menu/:id", "Update menu", "Admin"],
                      ["DELETE", "/api/menu/:id", "Hapus menu", "Admin"],
                      ["POST", "/api/orders", "Membuat pesanan baru", "User"],
                      ["GET", "/api/orders/:id", "Detail pesanan", "User"],
                      ["GET", "/api/reports/sales", "Laporan penjualan", "Admin"],
                    ]}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">4.2 UI Mockup Pages</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      "Landing Page",
                      "Login / Register",
                      "Menu Catalog",
                      "Product Detail",
                      "Shopping Cart",
                      "Checkout",
                      "Order History",
                      "Admin Dashboard",
                      "Sales Report",
                    ].map((page) => (
                      <div
                        key={page}
                        className="p-4 rounded-lg border border-latte bg-card text-center"
                      >
                        <p className="text-sm font-medium text-coffee-medium">{page}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Section>

            {/* Section 5: Security */}
            <Section id="security" title="5. Security Design">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">5.1 Authentication & Authorization</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                      <span>Menggunakan JWT (JSON Web Token) untuk autentikasi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                      <span>Role-based access control (RBAC) untuk otorisasi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                      <span>Password di-hash menggunakan bcrypt dengan salt</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">5.2 Data Protection</h3>
                  <DataTable
                    headers={["Aspek", "Implementasi"]}
                    rows={[
                      ["Enkripsi Password", "bcrypt dengan cost factor 12"],
                      ["Token Expiry", "Access token: 1 jam, Refresh token: 7 hari"],
                      ["HTTPS", "Semua komunikasi melalui HTTPS"],
                      ["Input Validation", "Validasi di client dan server side"],
                      ["SQL Injection", "Prepared statements dan parameterized queries"],
                      ["XSS Protection", "Content Security Policy dan sanitasi input"],
                    ]}
                  />
                </div>
              </div>
            </Section>
          </div>

          {/* Table of Contents */}
          <div className="order-1 lg:order-2">
            <TableOfContents items={tocItems} />
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default SDDPage;
