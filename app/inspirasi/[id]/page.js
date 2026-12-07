// app/inspirasi/[id]/page.js
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function DetailResepPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    notFound();
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/inspirasi"
          className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
        >
          ← Kembali ke Daftar Resep
        </Link>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
          {resep.cuisine} • {resep.difficulty}
        </span>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-6">
        <div className="space-y-2 border-b border-stone-100 pb-4">
          <h1 className="text-2xl font-bold text-stone-900">{resep.name}</h1>
          <div className="flex flex-wrap gap-3 text-xs text-stone-600">
            <span>Waktu Persiapan: {resep.prepTimeMinutes} menit</span>
            <span>•</span>
            <span>Waktu Masak: {resep.cookTimeMinutes} menit</span>
            <span>•</span>
            <span>Porsi: {resep.servings} orang</span>
            <span>•</span>
            <span>Kalori: {resep.caloriesPerServing} kkal/porsi</span>
          </div>
        </div>

        {/* Daftar Bahan (ingredients) */}
        <div className="space-y-2">
          <h2 className="text-base font-bold text-stone-900">
            Daftar Bahan (Ingredients)
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-stone-700">
            {resep.ingredients?.map((bahan, index) => (
              <li key={index}>{bahan}</li>
            ))}
          </ul>
        </div>

        {/* Langkah Pembuatan (instructions) */}
        {resep.instructions && resep.instructions.length > 0 && (
          <div className="space-y-2 border-t border-stone-100 pt-4">
            <h2 className="text-base font-bold text-stone-900">
              Cara Pembuatan
            </h2>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm text-stone-700">
              {resep.instructions.map((langkah, index) => (
                <li key={index}>{langkah}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
