// Server Component: mengambil data dari API publik gratis TVMaze (tanpa API Key)
async function ambilSerial(kata) {
  const res = await fetch(
    `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(kata)}`,
    { cache: "no-store" },
  );
  if (!res.ok)
    throw new Error(`Gagal mengambil data TVMaze (kata kunci "${kata}").`);
  const hasil = await res.json();
  return hasil.map((h) => h.show);
}

export default async function HalamanKatalog() {
  // Parallel fetching: dua permintaan berjalan bersamaan
  const [drama, komedi] = await Promise.all([
    ambilSerial("drama"),
    ambilSerial("comedy"),
  ]);

  const bagian = [
    { judul: "Serial Drama", data: drama.slice(0, 4) },
    { judul: "Serial Komedi", data: komedi.slice(0, 4) },
  ];

  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Inspirasi Tontonan (API Publik TVMaze)
        </h1>
        <p className="text-sm text-slate-600">
          Data diambil di Server Component dari api.tvmaze.com menggunakan
          Promise.all.
        </p>
      </div>

      {bagian.map((b) => (
        <div key={b.judul} className="space-y-3">
          <h2 className="text-lg font-bold text-slate-800">{b.judul}</h2>
          <div className="grid gap-4 md:grid-cols-4">
            {b.data.map((s) => (
              <article
                key={s.id}
                className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
              >
                {s.image?.medium ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={s.image.medium}
                    alt={s.name}
                    className="h-48 w-full rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-lg bg-slate-100 text-xs text-slate-400">
                    Tanpa poster
                  </div>
                )}
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {s.name}
                </h3>
                <p className="text-xs text-slate-600">
                  {s.premiered
                    ? s.premiered.slice(0, 4)
                    : "Tahun tidak diketahui"}{" "}
                  | Rating: {s.rating?.average ?? "-"}
                </p>
                <p className="text-xs text-slate-500">
                  {(s.genres || []).join(", ") || "Tanpa genre"}
                </p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
