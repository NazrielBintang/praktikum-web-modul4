// app/api/menu/route.js
import { NextResponse } from "next/server";
import { getSemuaMenu, setSemuaMenu } from "@/lib/menuStore";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();
  const tersediaParam = (searchParams.get("tersedia") || "")
    .trim()
    .toLowerCase();

  let hasil = [...getSemuaMenu()];

  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter(
      (item) => item.kategori.toLowerCase() === kategori.toLowerCase(),
    );
  }

  if (tersediaParam === "true") {
    hasil = hasil.filter((item) => item.tersedia === true);
  } else if (tersediaParam === "false") {
    hasil = hasil.filter((item) => item.tersedia === false);
  }

  if (cari) {
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(cari));
  }

  return NextResponse.json(
    {
      sukses: true,
      jumlah: hasil.length,
      data: hasil,
    },
    { status: 200 },
  );
}

export async function POST(request) {
  try {
    const body = await request.json();
    const nama = (body.nama || "").trim();
    const kategori = (body.kategori || "").trim();
    const harga = Number(body.harga);

    if (!nama || nama.length < 2) {
      return NextResponse.json(
        { sukses: false, pesan: "Nama menu wajib diisi minimal 2 karakter." },
        { status: 400 },
      );
    }

    if (!["Kopi", "Non-Kopi", "Camilan"].includes(kategori)) {
      return NextResponse.json(
        {
          sukses: false,
          pesan: "Kategori harus salah satu dari: Kopi, Non-Kopi, Camilan.",
        },
        { status: 400 },
      );
    }

    if (!Number.isFinite(harga) || harga <= 0) {
      return NextResponse.json(
        { sukses: false, pesan: "Harga harus berupa angka lebih dari 0." },
        { status: 400 },
      );
    }

    const daftarSaatIni = getSemuaMenu();
    const nextId =
      daftarSaatIni.length > 0
        ? Math.max(...daftarSaatIni.map((m) => m.id)) + 1
        : 1;

    const menuBaru = {
      id: nextId,
      nama,
      kategori,
      harga,
      tersedia: true,
    };

    setSemuaMenu([...daftarSaatIni, menuBaru]);

    return NextResponse.json(
      {
        sukses: true,
        pesan: "Menu baru berhasil ditambahkan.",
        data: menuBaru,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { sukses: false, pesan: "Format JSON pada body request tidak valid." },
      { status: 400 },
    );
  }
}
