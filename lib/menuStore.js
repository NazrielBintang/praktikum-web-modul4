// lib/menuStore.js
const dataAwal = [
  {
    id: 1,
    nama: "Es Kopi Susu Latte",
    kategori: "Kopi",
    harga: 22000,
    tersedia: true,
  },
  {
    id: 2,
    nama: "Americano Dingin",
    kategori: "Kopi",
    harga: 18000,
    tersedia: true,
  },
  {
    id: 3,
    nama: "Croissant Mentega",
    kategori: "Camilan",
    harga: 20000,
    tersedia: false,
  },
];

if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

export function getSemuaMenu() {
  return globalThis.daftarMenuStore;
}

export function setSemuaMenu(daftarBaru) {
  globalThis.daftarMenuStore = daftarBaru;
}
