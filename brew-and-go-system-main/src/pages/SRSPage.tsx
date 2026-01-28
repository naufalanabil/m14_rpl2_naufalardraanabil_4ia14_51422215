import PageLayout from "@/components/layout/PageLayout";
import Section from "@/components/Section";
import TableOfContents from "@/components/TableOfContents";
import DataTable from "@/components/DataTable";

const tocItems = [
  { id: "pendahuluan", label: "1. Pendahuluan" },
  { id: "deskripsi-umum", label: "2. Deskripsi Umum" },
  { id: "kebutuhan-fungsional", label: "3. Kebutuhan Fungsional" },
  { id: "kebutuhan-non-fungsional", label: "4. Kebutuhan Non-Fungsional" },
  { id: "constraints", label: "5. Batasan Sistem" },
];

const SRSPage = () => {
  return (
    <PageLayout>
      <div className="container py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="font-serif text-4xl font-bold text-coffee-dark mb-4">
            Software Requirements Specification
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Dokumen spesifikasi kebutuhan untuk Sistem Pemesanan Minuman Coffee Shop KopiKita
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_250px] gap-12">
          <div className="order-2 lg:order-1">
            {/* Section 1: Pendahuluan */}
            <Section id="pendahuluan" title="1. Pendahuluan">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">1.1 Tujuan</h3>
                  <p className="text-muted-foreground">
                    Dokumen SRS ini bertujuan untuk mendeskripsikan secara lengkap kebutuhan 
                    perangkat lunak untuk Sistem Pemesanan Minuman Coffee Shop "KopiKita". 
                    Dokumen ini akan digunakan sebagai panduan bagi tim pengembang dalam 
                    membangun sistem.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">1.2 Ruang Lingkup</h3>
                  <p className="text-muted-foreground">
                    Sistem Pemesanan Minuman Coffee Shop adalah aplikasi berbasis web yang 
                    memungkinkan pelanggan untuk memesan minuman secara online sebelum 
                    datang ke toko. Sistem ini akan mencakup:
                  </p>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                    <li>Manajemen akun pengguna (registrasi & login)</li>
                    <li>Katalog menu minuman</li>
                    <li>Sistem keranjang belanja</li>
                    <li>Proses checkout dan pembayaran</li>
                    <li>Panel admin untuk manajemen menu</li>
                    <li>Laporan penjualan</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">1.3 Definisi, Akronim, dan Singkatan</h3>
                  <DataTable
                    headers={["Istilah", "Definisi"]}
                    rows={[
                      ["SRS", "Software Requirements Specification"],
                      ["Admin", "Administrator sistem yang mengelola menu dan laporan"],
                      ["Kasir", "Pegawai yang memproses pesanan dan pembayaran"],
                      ["Pelanggan", "Pengguna yang memesan minuman"],
                      ["CRUD", "Create, Read, Update, Delete"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 2: Deskripsi Umum */}
            <Section id="deskripsi-umum" title="2. Deskripsi Umum">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">2.1 Perspektif Produk</h3>
                  <p className="text-muted-foreground">
                    Sistem ini merupakan aplikasi web standalone yang dapat diakses melalui 
                    browser. Sistem akan terintegrasi dengan sistem pembayaran dan database 
                    untuk menyimpan data menu, pesanan, dan pengguna.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">2.2 Fungsi Produk</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-cream border border-latte">
                      <h4 className="font-semibold text-coffee-dark mb-2">Pelanggan</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Registrasi & Login</li>
                        <li>• Melihat menu minuman</li>
                        <li>• Menambah ke keranjang</li>
                        <li>• Checkout & pembayaran</li>
                        <li>• Melihat riwayat pesanan</li>
                      </ul>
                    </div>
                    <div className="p-4 rounded-lg bg-cream border border-latte">
                      <h4 className="font-semibold text-coffee-dark mb-2">Admin</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Mengelola menu (CRUD)</li>
                        <li>• Melihat laporan penjualan</li>
                        <li>• Mengelola kategori minuman</li>
                        <li>• Melihat daftar pesanan</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">2.3 Karakteristik Pengguna</h3>
                  <DataTable
                    headers={["Aktor", "Deskripsi", "Hak Akses"]}
                    rows={[
                      ["Admin", "Pengelola sistem dengan akses penuh", "Full Access"],
                      ["Kasir", "Pegawai yang memproses pesanan", "Pesanan, Pembayaran"],
                      ["Pelanggan", "Pengguna umum yang memesan", "Menu, Keranjang, Checkout"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 3: Kebutuhan Fungsional */}
            <Section id="kebutuhan-fungsional" title="3. Kebutuhan Fungsional">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">3.1 Manajemen Pengguna</h3>
                  <DataTable
                    headers={["ID", "Kebutuhan", "Prioritas"]}
                    rows={[
                      ["FR-001", "Sistem harus menyediakan form registrasi untuk pelanggan baru", "Tinggi"],
                      ["FR-002", "Sistem harus menyediakan form login dengan email dan password", "Tinggi"],
                      ["FR-003", "Sistem harus dapat memvalidasi kredensial pengguna", "Tinggi"],
                      ["FR-004", "Sistem harus menyediakan fitur logout", "Tinggi"],
                      ["FR-005", "Sistem harus menyediakan fitur reset password", "Sedang"],
                    ]}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">3.2 Manajemen Menu</h3>
                  <DataTable
                    headers={["ID", "Kebutuhan", "Prioritas"]}
                    rows={[
                      ["FR-006", "Admin dapat menambah item menu baru", "Tinggi"],
                      ["FR-007", "Admin dapat mengubah detail item menu", "Tinggi"],
                      ["FR-008", "Admin dapat menghapus item menu", "Tinggi"],
                      ["FR-009", "Sistem harus menampilkan daftar menu dengan gambar", "Tinggi"],
                      ["FR-010", "Pelanggan dapat mencari menu berdasarkan nama", "Sedang"],
                      ["FR-011", "Pelanggan dapat filter menu berdasarkan kategori", "Sedang"],
                    ]}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">3.3 Keranjang & Checkout</h3>
                  <DataTable
                    headers={["ID", "Kebutuhan", "Prioritas"]}
                    rows={[
                      ["FR-012", "Pelanggan dapat menambah item ke keranjang", "Tinggi"],
                      ["FR-013", "Pelanggan dapat mengubah jumlah item di keranjang", "Tinggi"],
                      ["FR-014", "Pelanggan dapat menghapus item dari keranjang", "Tinggi"],
                      ["FR-015", "Sistem harus menampilkan total harga", "Tinggi"],
                      ["FR-016", "Pelanggan dapat melakukan checkout", "Tinggi"],
                      ["FR-017", "Sistem harus menyimpan detail pesanan", "Tinggi"],
                    ]}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-coffee-medium mb-2">3.4 Laporan</h3>
                  <DataTable
                    headers={["ID", "Kebutuhan", "Prioritas"]}
                    rows={[
                      ["FR-018", "Admin dapat melihat laporan penjualan harian", "Tinggi"],
                      ["FR-019", "Admin dapat melihat laporan penjualan bulanan", "Sedang"],
                      ["FR-020", "Admin dapat export laporan ke format PDF", "Rendah"],
                    ]}
                  />
                </div>
              </div>
            </Section>

            {/* Section 4: Kebutuhan Non-Fungsional */}
            <Section id="kebutuhan-non-fungsional" title="4. Kebutuhan Non-Fungsional">
              <div className="space-y-4">
                <DataTable
                  headers={["ID", "Kategori", "Kebutuhan"]}
                  rows={[
                    ["NFR-001", "Performance", "Halaman harus dimuat dalam waktu < 3 detik"],
                    ["NFR-002", "Security", "Password harus dienkripsi menggunakan bcrypt"],
                    ["NFR-003", "Security", "Sistem harus mencegah SQL Injection"],
                    ["NFR-004", "Usability", "Antarmuka harus responsif (mobile-friendly)"],
                    ["NFR-005", "Reliability", "Sistem harus memiliki uptime 99%"],
                    ["NFR-006", "Scalability", "Sistem harus mampu menangani 1000 user bersamaan"],
                  ]}
                />
              </div>
            </Section>

            {/* Section 5: Constraints */}
            <Section id="constraints" title="5. Batasan Sistem">
              <div className="space-y-4">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                    <span>Sistem hanya dapat diakses melalui web browser modern (Chrome, Firefox, Safari, Edge)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                    <span>Pembayaran saat ini hanya mendukung metode tunai dan transfer bank</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                    <span>Sistem memerlukan koneksi internet untuk beroperasi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 mt-2 rounded-full bg-caramel flex-shrink-0" />
                    <span>Data pesanan disimpan selama 1 tahun</span>
                  </li>
                </ul>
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

export default SRSPage;
