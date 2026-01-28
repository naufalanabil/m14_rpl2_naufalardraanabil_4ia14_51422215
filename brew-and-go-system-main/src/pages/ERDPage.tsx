import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
import DataTable from "@/components/DataTable";

const tocItems = [
  { id: "overview", label: "1. Overview ERD" },
  { id: "entities", label: "2. Entitas" },
  { id: "relationships", label: "3. Relasi" },
  { id: "attributes", label: "4. Atribut Detail" },
];

const ERDPage = () => {
  return (
    <PageLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-coffee-dark mb-4">
            Entity Relationship Diagram
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Struktur database untuk Sistem Pemesanan Minuman Coffee Shop KopiKita
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_250px] gap-12">
          <div className="order-2 lg:order-1">
            {/* Section 1: Overview */}
            <Section id="overview" title="1. Overview ERD">
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  Entity Relationship Diagram (ERD) berikut menggambarkan struktur database 
                  sistem KopiKita dengan entitas utama dan relasinya.
                </p>
                
                <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                  <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
┌─────────────────┐         ┌─────────────────┐
│     USERS       │         │   CATEGORIES    │
├─────────────────┤         ├─────────────────┤
│ PK id           │         │ PK id           │
│    email        │         │    name         │
│    password     │         │    description  │
│    name         │         │    created_at   │
│    role         │         └────────┬────────┘
│    phone        │                  │
│    created_at   │                  │ 1
└────────┬────────┘                  │
         │                           │
         │ 1                         │ *
         │                  ┌────────┴────────┐
         │                  │   MENU_ITEMS    │
         │                  ├─────────────────┤
         │                  │ PK id           │
         │                  │ FK category_id  │
         │                  │    name         │
         │                  │    description  │
         │                  │    price        │
         │                  │    image_url    │
         │                  │    is_available │
         │                  │    created_at   │
         │                  └────────┬────────┘
         │                           │
         │ *                         │ 1
┌────────┴────────┐                  │
│     ORDERS      │                  │
├─────────────────┤                  │
│ PK id           │                  │
│ FK user_id      │──────────────────┤
│    order_number │                  │
│    total_amount │                  │
│    status       │                  │
│    payment_method                  │
│    payment_status│                 │
│    notes        │                  │
│    created_at   │                  │
└────────┬────────┘                  │
         │                           │
         │ 1                         │ *
         │                  ┌────────┴────────┐
         │                  │   ORDER_ITEMS   │
         │                  ├─────────────────┤
         │                  │ PK id           │
         └─────────────────►│ FK order_id     │
                            │ FK menu_item_id │
                            │    quantity     │
                            │    unit_price   │
                            │    subtotal     │
                            │    notes        │
                            └─────────────────┘

┌─────────────────┐
│    PAYMENTS     │
├─────────────────┤
│ PK id           │
│ FK order_id     │
│    amount       │
│    method       │
│    status       │
│    transaction_id│
│    paid_at      │
└─────────────────┘
`}
                  </pre>
                </div>
              </div>
            </Section>

            {/* Section 2: Entities */}
            <Section id="entities" title="2. Entitas">
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    {
                      name: "Users",
                      desc: "Menyimpan data pengguna (admin, kasir, pelanggan)",
                      icon: "👤",
                    },
                    {
                      name: "Categories",
                      desc: "Kategori minuman (Kopi, Teh, Non-Coffee, dll)",
                      icon: "📁",
                    },
                    {
                      name: "Menu Items",
                      desc: "Daftar minuman yang dijual",
                      icon: "☕",
                    },
                    {
                      name: "Orders",
                      desc: "Transaksi pesanan pelanggan",
                      icon: "📋",
                    },
                    {
                      name: "Order Items",
                      desc: "Detail item dalam setiap pesanan",
                      icon: "📝",
                    },
                    {
                      name: "Payments",
                      desc: "Riwayat pembayaran",
                      icon: "💳",
                    },
                  ].map((entity) => (
                    <div
                      key={entity.name}
                      className="p-4 rounded-lg border border-latte bg-card"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{entity.icon}</span>
                        <h4 className="font-semibold text-coffee-dark">{entity.name}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{entity.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* Section 3: Relationships */}
            <Section id="relationships" title="3. Relasi">
              <div className="space-y-6">
                <DataTable
                  headers={["Entitas 1", "Relasi", "Entitas 2", "Keterangan"]}
                  rows={[
                    ["Users", "1 : N", "Orders", "Satu user dapat memiliki banyak pesanan"],
                    ["Categories", "1 : N", "Menu Items", "Satu kategori memiliki banyak menu"],
                    ["Orders", "1 : N", "Order Items", "Satu pesanan memiliki banyak item"],
                    ["Menu Items", "1 : N", "Order Items", "Satu menu dapat dipesan berkali-kali"],
                    ["Orders", "1 : 1", "Payments", "Satu pesanan memiliki satu pembayaran"],
                  ]}
                />

                <div className="p-4 rounded-lg bg-cream border border-latte">
                  <h4 className="font-semibold text-coffee-dark mb-2">Notasi ERD</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li><strong>PK</strong> = Primary Key (Kunci Primer)</li>
                    <li><strong>FK</strong> = Foreign Key (Kunci Asing)</li>
                    <li><strong>1 : N</strong> = One-to-Many relationship</li>
                    <li><strong>1 : 1</strong> = One-to-One relationship</li>
                  </ul>
                </div>
              </div>
            </Section>

            {/* Section 4: Attributes */}
            <Section id="attributes" title="4. Atribut Detail">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-cream">
                  <h4 className="font-semibold text-coffee-dark mb-3">Tabel: users</h4>
                  <DataTable
                    headers={["Atribut", "Tipe", "Constraint", "Deskripsi"]}
                    rows={[
                      ["id", "UUID", "PRIMARY KEY", "Identifier unik"],
                      ["email", "VARCHAR(255)", "UNIQUE, NOT NULL", "Email pengguna"],
                      ["password", "VARCHAR(255)", "NOT NULL", "Password terenkripsi"],
                      ["name", "VARCHAR(100)", "NOT NULL", "Nama lengkap"],
                      ["role", "ENUM", "NOT NULL", "admin/kasir/pelanggan"],
                      ["phone", "VARCHAR(20)", "NULL", "Nomor telepon"],
                      ["created_at", "TIMESTAMP", "DEFAULT NOW()", "Waktu registrasi"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-cream">
                  <h4 className="font-semibold text-coffee-dark mb-3">Tabel: menu_items</h4>
                  <DataTable
                    headers={["Atribut", "Tipe", "Constraint", "Deskripsi"]}
                    rows={[
                      ["id", "UUID", "PRIMARY KEY", "Identifier unik"],
                      ["category_id", "UUID", "FOREIGN KEY", "Referensi ke categories"],
                      ["name", "VARCHAR(100)", "NOT NULL", "Nama minuman"],
                      ["description", "TEXT", "NULL", "Deskripsi minuman"],
                      ["price", "DECIMAL(10,2)", "NOT NULL", "Harga"],
                      ["image_url", "VARCHAR(500)", "NULL", "URL gambar"],
                      ["is_available", "BOOLEAN", "DEFAULT TRUE", "Status tersedia"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-cream">
                  <h4 className="font-semibold text-coffee-dark mb-3">Tabel: orders</h4>
                  <DataTable
                    headers={["Atribut", "Tipe", "Constraint", "Deskripsi"]}
                    rows={[
                      ["id", "UUID", "PRIMARY KEY", "Identifier unik"],
                      ["user_id", "UUID", "FOREIGN KEY", "Referensi ke users"],
                      ["order_number", "VARCHAR(20)", "UNIQUE", "Nomor pesanan"],
                      ["total_amount", "DECIMAL(10,2)", "NOT NULL", "Total harga"],
                      ["status", "ENUM", "NOT NULL", "pending/processing/completed/cancelled"],
                      ["payment_method", "VARCHAR(50)", "NOT NULL", "Metode pembayaran"],
                      ["payment_status", "ENUM", "NOT NULL", "unpaid/paid/refunded"],
                      ["notes", "TEXT", "NULL", "Catatan pesanan"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-cream">
                  <h4 className="font-semibold text-coffee-dark mb-3">Tabel: order_items</h4>
                  <DataTable
                    headers={["Atribut", "Tipe", "Constraint", "Deskripsi"]}
                    rows={[
                      ["id", "UUID", "PRIMARY KEY", "Identifier unik"],
                      ["order_id", "UUID", "FOREIGN KEY", "Referensi ke orders"],
                      ["menu_item_id", "UUID", "FOREIGN KEY", "Referensi ke menu_items"],
                      ["quantity", "INTEGER", "NOT NULL", "Jumlah item"],
                      ["unit_price", "DECIMAL(10,2)", "NOT NULL", "Harga satuan"],
                      ["subtotal", "DECIMAL(10,2)", "NOT NULL", "Subtotal item"],
                      ["notes", "TEXT", "NULL", "Catatan khusus (less sugar, dll)"],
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

export default ERDPage;
