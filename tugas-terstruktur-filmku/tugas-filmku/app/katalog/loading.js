export default function LoadingKatalog() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-slate-700 animate-pulse">
        Sedang mengambil data serial dari API publik TVMaze...
      </p>
      <div className="grid gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-64 animate-pulse rounded-xl bg-slate-200" />
        ))}
      </div>
    </div>
  );
}
