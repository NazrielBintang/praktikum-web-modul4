// app/inspirasi/page.js
import Link from "next/link";

export default async function HalamanInspirasi() {
  const res = await fetch("https://dummyjson.com/recipes?limit=6", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data dari API publik DummyJSON.");
  }

  const hasil = await res.json();
  const daftarResep = hasil.recipes;

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">
            Inspirasi Resep Kafe (API Publik Gratis)
          </h1>
          <p className="text-sm text-stone-600">
            Data diambil langsung di Server Component dari
            dummyjson.com/recipes.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-semibold text-stone-800 underline"
        >
          Kembali ke Katalog Menu
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarResep.map((resep) => (
          <article
            key={resep.id}
            className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                <span>{resep.cuisine}</span>
                <span>Rating: {resep.rating}</span>
              </div>
              <h2 className="mt-1 text-base font-bold text-stone-900">
                {resep.name}
              </h2>
              <p className="mt-2 text-xs text-stone-600">
                Persiapan: {resep.prepTimeMinutes} menit | Level:{" "}
                {resep.difficulty}
              </p>
            </div>

            <div className="mt-3 border-t border-stone-100 pt-3">
              <Link
                href={`/inspirasi/${resep.id}`}
                className="inline-block rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800"
              >
                Lihat Detail Resep →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
