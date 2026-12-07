// app/inspirasi/loading.js
export default function LoadingInspirasi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-stone-700">
        Sedang mengambil inspirasi resep dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-xl bg-stone-200" />
        ))}
      </div>
    </div>
  );
}
