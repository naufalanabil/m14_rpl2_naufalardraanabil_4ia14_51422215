import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
import DataTable from "@/components/DataTable";
import { Badge } from "@/components/ui/badge";

const tocItems = [
  { id: "auth", label: "1. Autentikasi" },
  { id: "menu", label: "2. Manajemen Menu" },
  { id: "cart", label: "3. Keranjang Belanja" },
  { id: "checkout", label: "4. Checkout & Pembayaran" },
  { id: "admin", label: "5. Admin & Laporan" },
];

const TestCasesPage = () => {
  return (
    <PageLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-coffee-dark mb-4">
            Test Cases
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dokumen pengujian untuk validasi fungsionalitas sistem KopiKita
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_250px] gap-12">
          <div className="order-2 lg:order-1">
            {/* Legend */}
            <div className="mb-8 p-4 rounded-lg bg-cream border border-latte">
              <h4 className="font-semibold text-coffee-dark mb-3">Legenda Status</h4>
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                <Badge variant="outline" className="border-destructive bg-destructive/10 text-destructive">Fail</Badge>
                <Badge variant="outline" className="border-caramel bg-caramel/10 text-caramel">Pending</Badge>
              </div>
            </div>

            {/* Section 1: Authentication */}
            <Section id="auth" title="1. Test Cases - Autentikasi">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-AUTH-001: Registrasi Berhasil</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "User belum memiliki akun"],
                      ["Test Data", "Email: test@example.com, Password: Test1234!"],
                      ["Steps", "1. Buka halaman registrasi\n2. Isi form dengan data valid\n3. Klik tombol Register"],
                      ["Expected Result", "Akun berhasil dibuat, redirect ke halaman login"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-AUTH-002: Registrasi dengan Email Sudah Terdaftar</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Email sudah terdaftar di sistem"],
                      ["Test Data", "Email: existing@example.com"],
                      ["Steps", "1. Buka halaman registrasi\n2. Masukkan email yang sudah terdaftar\n3. Klik Register"],
                      ["Expected Result", "Menampilkan pesan error 'Email sudah terdaftar'"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-AUTH-003: Login Berhasil</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "User sudah terdaftar"],
                      ["Test Data", "Email: test@example.com, Password: Test1234!"],
                      ["Steps", "1. Buka halaman login\n2. Masukkan kredensial valid\n3. Klik Login"],
                      ["Expected Result", "Login berhasil, redirect ke dashboard/menu"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-AUTH-004: Login dengan Password Salah</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "User sudah terdaftar"],
                      ["Test Data", "Email: test@example.com, Password: wrongpass"],
                      ["Steps", "1. Buka halaman login\n2. Masukkan password salah\n3. Klik Login"],
                      ["Expected Result", "Menampilkan pesan error 'Email atau password salah'"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 2: Menu Management */}
            <Section id="menu" title="2. Test Cases - Manajemen Menu">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-MENU-001: Melihat Daftar Menu</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Menu sudah tersedia di database"],
                      ["Steps", "1. Buka halaman menu\n2. Scroll untuk melihat semua item"],
                      ["Expected Result", "Menampilkan daftar menu dengan gambar, nama, dan harga"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-MENU-002: Admin Menambah Menu Baru</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Login sebagai Admin"],
                      ["Test Data", "Nama: Caramel Latte, Harga: 35000, Kategori: Kopi"],
                      ["Steps", "1. Buka panel admin\n2. Klik 'Tambah Menu'\n3. Isi form\n4. Klik Simpan"],
                      ["Expected Result", "Menu baru berhasil ditambahkan"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-MENU-003: Filter Menu Berdasarkan Kategori</h4>
                    <Badge variant="outline" className="border-caramel bg-caramel/10 text-caramel">Pending</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Menu dengan berbagai kategori tersedia"],
                      ["Steps", "1. Buka halaman menu\n2. Pilih filter 'Kopi'\n3. Lihat hasil"],
                      ["Expected Result", "Hanya menampilkan menu kategori Kopi"],
                      ["Actual Result", "Belum ditest"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 3: Cart */}
            <Section id="cart" title="3. Test Cases - Keranjang Belanja">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CART-001: Menambah Item ke Keranjang</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "User sudah login"],
                      ["Steps", "1. Pilih menu\n2. Klik 'Tambah ke Keranjang'"],
                      ["Expected Result", "Item berhasil ditambahkan, jumlah item di keranjang bertambah"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CART-002: Mengubah Jumlah Item</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Keranjang sudah berisi minimal 1 item"],
                      ["Steps", "1. Buka keranjang\n2. Klik tombol '+' atau '-'\n3. Lihat perubahan"],
                      ["Expected Result", "Jumlah item dan total harga terupdate"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CART-003: Menghapus Item dari Keranjang</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Keranjang sudah berisi item"],
                      ["Steps", "1. Buka keranjang\n2. Klik tombol hapus pada item"],
                      ["Expected Result", "Item dihapus dari keranjang"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 4: Checkout */}
            <Section id="checkout" title="4. Test Cases - Checkout & Pembayaran">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CHK-001: Checkout Berhasil</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Keranjang berisi minimal 1 item"],
                      ["Steps", "1. Klik 'Checkout'\n2. Pilih metode pembayaran\n3. Konfirmasi pesanan"],
                      ["Expected Result", "Pesanan berhasil dibuat dengan nomor order"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CHK-002: Checkout dengan Keranjang Kosong</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Keranjang kosong"],
                      ["Steps", "1. Buka keranjang\n2. Klik 'Checkout'"],
                      ["Expected Result", "Tombol checkout disabled atau menampilkan pesan"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-CHK-003: Pembayaran Transfer Bank</h4>
                    <Badge variant="outline" className="border-caramel bg-caramel/10 text-caramel">Pending</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Pesanan sudah dibuat"],
                      ["Steps", "1. Pilih metode 'Transfer Bank'\n2. Lihat instruksi pembayaran\n3. Upload bukti transfer"],
                      ["Expected Result", "Status pembayaran berubah menjadi 'Menunggu Verifikasi'"],
                      ["Actual Result", "Belum ditest"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 5: Admin */}
            <Section id="admin" title="5. Test Cases - Admin & Laporan">
              <div className="space-y-6">
                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-ADM-001: Melihat Laporan Penjualan Harian</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Login sebagai Admin, ada transaksi hari ini"],
                      ["Steps", "1. Buka dashboard admin\n2. Pilih menu 'Laporan'\n3. Pilih filter 'Hari Ini'"],
                      ["Expected Result", "Menampilkan total penjualan dan daftar transaksi hari ini"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-ADM-002: Kasir Update Status Pesanan</h4>
                    <Badge variant="outline" className="border-accent bg-accent/10 text-accent">Pass</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Login sebagai Kasir, ada pesanan pending"],
                      ["Steps", "1. Pilih pesanan pending\n2. Klik 'Proses'\n3. Klik 'Selesai' saat siap"],
                      ["Expected Result", "Status pesanan berubah dari pending → processing → completed"],
                      ["Actual Result", "Sesuai expected"],
                    ]}
                  />
                </div>

                <div className="p-4 rounded-lg border border-latte bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-coffee-dark">TC-ADM-003: Export Laporan ke PDF</h4>
                    <Badge variant="outline" className="border-caramel bg-caramel/10 text-caramel">Pending</Badge>
                  </div>
                  <DataTable
                    headers={["Field", "Value"]}
                    rows={[
                      ["Precondition", "Login sebagai Admin"],
                      ["Steps", "1. Buka halaman laporan\n2. Pilih rentang tanggal\n3. Klik 'Export PDF'"],
                      ["Expected Result", "File PDF laporan terdownload"],
                      ["Actual Result", "Belum ditest"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Summary Table */}
            <Section id="summary" title="Ringkasan Test Cases">
              <div className="p-4 rounded-lg border border-latte bg-cream">
                <DataTable
                  headers={["Modul", "Total TC", "Pass", "Fail", "Pending"]}
                  rows={[
                    ["Autentikasi", "4", "4", "0", "0"],
                    ["Manajemen Menu", "3", "2", "0", "1"],
                    ["Keranjang Belanja", "3", "3", "0", "0"],
                    ["Checkout & Pembayaran", "3", "2", "0", "1"],
                    ["Admin & Laporan", "3", "2", "0", "1"],
                    ["TOTAL", "16", "13", "0", "3"],
                  ]}
                />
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

export default TestCasesPage;
