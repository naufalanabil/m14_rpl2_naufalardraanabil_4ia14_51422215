import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tocItems = [
  { id: "use-case", label: "1. Use Case Diagram" },
  { id: "activity", label: "2. Activity Diagram" },
  { id: "sequence", label: "3. Sequence Diagram" },
  { id: "class", label: "4. Class Diagram" },
];

const UMLPage = () => {
  return (
    <PageLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-coffee-dark mb-4">
            UML Diagrams
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Unified Modeling Language diagrams untuk visualisasi sistem KopiKita
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_250px] gap-12">
          <div className="order-2 lg:order-1">
            {/* Section 1: Use Case */}
            <Section id="use-case" title="1. Use Case Diagram">
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  Use Case Diagram menggambarkan interaksi antara aktor (Admin, Kasir, Pelanggan) 
                  dengan sistem.
                </p>
                
                <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                  <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
┌─────────────────────────────────────────────────────────────────────┐
│                    SISTEM PEMESANAN KOPIKITA                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│    ┌──────────┐                                                     │
│    │  Admin   │                                                     │
│    └────┬─────┘                                                     │
│         │                                                           │
│         ├──────────► (Kelola Menu)                                  │
│         ├──────────► (Lihat Laporan Penjualan)                      │
│         ├──────────► (Kelola Kategori)                              │
│         └──────────► (Kelola User)                                  │
│                                                                     │
│    ┌──────────┐                                                     │
│    │  Kasir   │                                                     │
│    └────┬─────┘                                                     │
│         │                                                           │
│         ├──────────► (Proses Pesanan)                               │
│         ├──────────► (Update Status Pesanan)                        │
│         └──────────► (Terima Pembayaran)                            │
│                                                                     │
│    ┌──────────┐                                                     │
│    │Pelanggan │                                                     │
│    └────┬─────┘                                                     │
│         │                                                           │
│         ├──────────► (Registrasi)                                   │
│         ├──────────► (Login)                                        │
│         ├──────────► (Lihat Menu)                                   │
│         ├──────────► (Tambah ke Keranjang)                          │
│         ├──────────► (Checkout)                                     │
│         └──────────► (Lihat Riwayat Pesanan)                        │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
`}
                  </pre>
                </div>

                <div className="p-4 rounded-lg bg-card border border-latte">
                  <h4 className="font-semibold text-coffee-dark mb-2">Deskripsi Use Case</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-coffee-medium">UC-01: Registrasi</p>
                      <p className="text-muted-foreground">Pelanggan membuat akun baru</p>
                    </div>
                    <div>
                      <p className="font-medium text-coffee-medium">UC-02: Login</p>
                      <p className="text-muted-foreground">User masuk ke sistem</p>
                    </div>
                    <div>
                      <p className="font-medium text-coffee-medium">UC-03: Lihat Menu</p>
                      <p className="text-muted-foreground">Melihat daftar minuman</p>
                    </div>
                    <div>
                      <p className="font-medium text-coffee-medium">UC-04: Checkout</p>
                      <p className="text-muted-foreground">Proses pemesanan dan bayar</p>
                    </div>
                  </div>
                </div>
              </div>
            </Section>

            {/* Section 2: Activity */}
            <Section id="activity" title="2. Activity Diagram">
              <div className="space-y-6">
                <Tabs defaultValue="order" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-4">
                    <TabsTrigger value="order">Proses Pemesanan</TabsTrigger>
                    <TabsTrigger value="admin">Kelola Menu</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="order">
                    <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                      <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
     ┌─────────┐
     │  Start  │
     └────┬────┘
          │
          ▼
    ┌───────────┐
    │   Login   │
    └─────┬─────┘
          │
          ▼
   ┌────────────┐
   │ Lihat Menu │
   └──────┬─────┘
          │
          ▼
  ┌─────────────────┐
  │ Pilih Minuman   │
  └────────┬────────┘
           │
           ▼
 ┌──────────────────┐
 │ Tambah Keranjang │
 └─────────┬────────┘
           │
           ▼
      ◇ Lanjut?
     /         \\
   Ya           Tidak
   │              │
   ▼              │
┌──────────┐      │
│ Checkout │◄─────┘
└────┬─────┘
     │
     ▼
┌───────────┐
│ Pembayaran│
└─────┬─────┘
      │
      ▼
 ┌──────────┐
 │ Selesai  │
 └──────────┘
`}
                      </pre>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="admin">
                    <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                      <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
     ┌─────────┐
     │  Start  │
     └────┬────┘
          │
          ▼
    ┌───────────┐
    │Login Admin│
    └─────┬─────┘
          │
          ▼
   ┌────────────┐
   │ Dashboard  │
   └──────┬─────┘
          │
          ▼
    ◇ Aksi Menu?
   /     │      \\
Tambah  Edit   Hapus
  │      │       │
  ▼      ▼       ▼
┌────┐ ┌────┐ ┌─────┐
│Form│ │Form│ │Konfir│
│Baru│ │Edit│ │masi  │
└──┬─┘ └──┬─┘ └──┬──┘
   │      │      │
   └──────┴──────┘
          │
          ▼
    ┌──────────┐
    │ Simpan DB│
    └────┬─────┘
         │
         ▼
    ┌─────────┐
    │ Selesai │
    └─────────┘
`}
                      </pre>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </Section>

            {/* Section 3: Sequence */}
            <Section id="sequence" title="3. Sequence Diagram">
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  Sequence Diagram untuk proses pemesanan minuman.
                </p>
                
                <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                  <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
Pelanggan      Frontend       Backend        Database
    │              │              │              │
    │──(1)Login───►│              │              │
    │              │──(2)Auth────►│              │
    │              │              │──(3)Query───►│
    │              │              │◄─(4)User─────│
    │              │◄─(5)Token────│              │
    │◄─(6)Success──│              │              │
    │              │              │              │
    │──(7)GetMenu─►│              │              │
    │              │──(8)Request─►│              │
    │              │              │──(9)Query───►│
    │              │              │◄(10)Items────│
    │              │◄(11)Menu─────│              │
    │◄(12)Display──│              │              │
    │              │              │              │
    │─(13)AddCart─►│              │              │
    │◄─(14)Updated─│              │              │
    │              │              │              │
    │─(15)Checkout►│              │              │
    │              │─(16)Order───►│              │
    │              │              │─(17)Save────►│
    │              │              │◄(18)OK───────│
    │              │◄(19)OrderID──│              │
    │◄(20)Confirm──│              │              │
    │              │              │              │
`}
                  </pre>
                </div>
              </div>
            </Section>

            {/* Section 4: Class */}
            <Section id="class" title="4. Class Diagram">
              <div className="space-y-6">
                <p className="text-muted-foreground">
                  Class Diagram menggambarkan struktur kelas dan relasinya dalam sistem.
                </p>
                
                <div className="p-6 rounded-xl bg-cream border border-latte overflow-x-auto">
                  <pre className="text-sm text-coffee-dark font-mono whitespace-pre">
{`
┌─────────────────────┐       ┌─────────────────────┐
│        User         │       │      MenuItem       │
├─────────────────────┤       ├─────────────────────┤
│ - id: UUID          │       │ - id: UUID          │
│ - email: String     │       │ - name: String      │
│ - password: String  │       │ - description: Text │
│ - name: String      │       │ - price: Decimal    │
│ - role: Enum        │       │ - imageUrl: String  │
├─────────────────────┤       │ - isAvailable: Bool │
│ + register()        │       ├─────────────────────┤
│ + login()           │       │ + create()          │
│ + logout()          │       │ + update()          │
└─────────────────────┘       │ + delete()          │
         │                    └─────────────────────┘
         │ 1                            │
         │                              │ *
         ▼ *                            ▼
┌─────────────────────┐       ┌─────────────────────┐
│       Order         │       │     OrderItem       │
├─────────────────────┤       ├─────────────────────┤
│ - id: UUID          │◄──────│ - id: UUID          │
│ - userId: UUID      │   1 * │ - orderId: UUID     │
│ - totalAmount: Dec  │       │ - menuItemId: UUID  │
│ - status: Enum      │       │ - quantity: Int     │
│ - paymentMethod: Str│       │ - subtotal: Decimal │
│ - createdAt: Date   │       ├─────────────────────┤
├─────────────────────┤       │ + calculateSubtotal()│
│ + create()          │       └─────────────────────┘
│ + updateStatus()    │
│ + getDetails()      │       ┌─────────────────────┐
└─────────────────────┘       │      Category       │
                              ├─────────────────────┤
                              │ - id: UUID          │
                              │ - name: String      │
                              │ - description: Text │
                              ├─────────────────────┤
                              │ + create()          │
                              │ + getItems()        │
                              └─────────────────────┘
`}
                  </pre>
                </div>

                <div className="p-4 rounded-lg bg-card border border-latte">
                  <h4 className="font-semibold text-coffee-dark mb-2">Relasi Antar Kelas</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• <strong>User - Order:</strong> One-to-Many (1 user memiliki banyak order)</li>
                    <li>• <strong>Order - OrderItem:</strong> One-to-Many (1 order memiliki banyak item)</li>
                    <li>• <strong>MenuItem - OrderItem:</strong> One-to-Many (1 menu ada di banyak order)</li>
                    <li>• <strong>Category - MenuItem:</strong> One-to-Many (1 kategori memiliki banyak menu)</li>
                  </ul>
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

export default UMLPage;
