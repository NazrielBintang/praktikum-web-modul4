// app/components/KatalogMenuClient.js
"use client";

import { useEffect, useState } from "react";

const KATEGORI_LIST = ["Semua", "Kopi", "Non-Kopi", "Camilan"];
const STATUS_LIST = ["Semua", "Tersedia", "Habis"];

export default function KatalogMenuClient() {
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [cari, setCari] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("Kopi");
  const [harga, setHarga] = useState("");
  const [editId, setEditId] = useState(null);
  const [hargaBaru, setHargaBaru] = useState("");
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");

  async function muatMenu(
    kata = cari,
    kat = filterKategori,
    status = filterStatus,
  ) {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (kat !== "Semua") params.set("kategori", kat);
      if (status === "Tersedia") params.set("tersedia", "true");
      if (status === "Habis") params.set("tersedia", "false");

      const queryString = params.toString();
      const url = queryString ? `/api/menu?${queryString}` : "/api/menu";

      const res = await fetch(url);
      if (!res.ok) throw new Error("Gagal memuat daftar menu.");
      const json = await res.json();
      setDaftarMenu(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function handleResetFilter() {
    setCari("");
    setFilterKategori("Semua");
    setFilterStatus("Semua");
    muatMenu("", "Semua", "Semua");
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch("/api/menu");
        if (!res.ok) throw new Error("Gagal memuat daftar menu.");
        const json = await res.json();
        setDaftarMenu(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError("");

    const res = await fetch("/api/menu", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama, kategori, harga: Number(harga) }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menambahkan menu.");
      return;
    }

    setNama("");
    setHarga("");
    muatMenu(cari, filterKategori, filterStatus);
  }

  async function handleSimpanHarga(id) {
    setPesanError("");
    const hargaValid = Number(hargaBaru);

    if (!hargaValid || hargaValid <= 0) {
      setPesanError("Harga baru harus lebih dari 0.");
      return;
    }

    const res = await fetch(`/api/menu/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ harga: hargaValid }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal memperbarui harga.");
      return;
    }

    setEditId(null);
    setHargaBaru("");
    muatMenu(cari, filterKategori, filterStatus);
  }

  async function handleToggleStatus(menu) {
    await fetch(`/api/menu/${menu.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tersedia: !menu.tersedia }),
    });
    muatMenu(cari, filterKategori, filterStatus);
  }

  async function handleHapus(id) {
    await fetch(`/api/menu/${id}`, { method: "DELETE" });
    muatMenu(cari, filterKategori, filterStatus);
  }

  const totalTersedia = daftarMenu.filter((m) => m.tersedia).length;

  return (
    <div className="space-y-6">
      {/* Ringkasan KPI */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Manajemen Menu KopiKampus
          </h1>
          <p className="text-sm text-stone-600">
            Kelola daftar minuman dan camilan melalui Route Handler /api/menu.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">
              {daftarMenu.length}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TOTAL MENU
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">
              {totalTersedia}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              TERSEDIA
            </div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-stone-900">
              {daftarMenu.length - totalTersedia}
            </div>
            <div className="text-[11px] font-semibold text-stone-500">
              HABIS
            </div>
          </div>
        </div>
      </div>

      {/* Form Tambah Menu */}
      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-sm font-bold text-stone-900">
          Tambah Menu Baru (POST /api/menu)
        </h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama menu (mis. Matcha Latte)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          >
            <option value="Kopi">Kopi</option>
            <option value="Non-Kopi">Non-Kopi</option>
            <option value="Camilan">Camilan</option>
          </select>
          <input
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            + Simpan Menu
          </button>
        </div>
      </form>

      {/* Pencarian, Filter Kategori & Filter Status */}
      <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Cari nama menu, misalnya latte atau matcha..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="min-w-[220px] flex-1 rounded-lg border border-stone-300 bg-stone-50 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={() => muatMenu(cari, filterKategori, filterStatus)}
            className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
          >
            Cari
          </button>
          <button
            type="button"
            onClick={handleResetFilter}
            className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Reset
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-stone-500">
              Kategori:
            </span>
            {KATEGORI_LIST.map((kat) => (
              <button
                type="button"
                key={kat}
                onClick={() => {
                  setFilterKategori(kat);
                  muatMenu(cari, kat, filterStatus);
                }}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  filterKategori === kat
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-300 bg-white text-stone-700"
                }`}
              >
                {kat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-stone-500">
              Status:
            </span>
            {STATUS_LIST.map((status) => (
              <button
                type="button"
                key={status}
                onClick={() => {
                  setFilterStatus(status);
                  muatMenu(cari, filterKategori, status);
                }}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  filterStatus === status
                    ? "border-amber-700 bg-amber-700 text-white"
                    : "border-stone-300 bg-white text-stone-700"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Menu */}
      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/menu...</p>
      ) : daftarMenu.length === 0 ? (
        <p className="text-sm text-stone-500">Tidak ada menu yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarMenu.map((menu) => (
            <div
              key={menu.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {menu.kategori}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      menu.tersedia
                        ? "bg-green-100 text-green-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {menu.tersedia ? "Tersedia" : "Habis"}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-bold text-stone-900">
                  {menu.nama}
                </h3>

                {editId === menu.id ? (
                  <div className="mt-2 flex items-center gap-2">
                    <input
                      type="number"
                      value={hargaBaru}
                      onChange={(e) => setHargaBaru(e.target.value)}
                      placeholder="Harga baru"
                      className="w-36 rounded-lg border border-stone-300 bg-stone-50 px-2.5 py-1 text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => handleSimpanHarga(menu.id)}
                      className="rounded-lg bg-stone-900 px-3 py-1 text-xs font-semibold text-white hover:bg-stone-800"
                    >
                      Simpan Harga
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditId(null);
                        setHargaBaru("");
                      }}
                      className="rounded-lg border border-stone-300 px-2.5 py-1 text-xs font-semibold text-stone-700"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <p className="text-sm font-semibold text-stone-700">
                    Rp {menu.harga.toLocaleString("id-ID")}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditId(menu.id);
                    setHargaBaru(String(menu.harga));
                  }}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  Edit Harga (PATCH)
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleStatus(menu)}
                  className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                >
                  {menu.tersedia
                    ? "Tandai Habis (PATCH)"
                    : "Tandai Tersedia (PATCH)"}
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(menu.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
