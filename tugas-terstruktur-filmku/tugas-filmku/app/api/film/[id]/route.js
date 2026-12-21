import { NextResponse } from 'next/server';
import { getSemuaFilm, setSemuaFilm, STATUS_VALID } from '@/lib/filmStore';

function tidakDitemukan(id) {
  return NextResponse.json({ pesan: `Film dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}

// GET /api/film/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const film = getSemuaFilm().find((f) => f.id === Number(id));
  if (!film) return tidakDitemukan(id);
  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/film/:id  (ubah status dan/atau rating)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = getSemuaFilm().find((f) => f.id === Number(id));
  if (!film) return tidakDitemukan(id);

  try {
    const body = await request.json();

    if ('status' in body && !STATUS_VALID.includes(body.status)) {
      return NextResponse.json(
        { pesan: `Status harus salah satu dari: ${STATUS_VALID.join(', ')}.` },
        { status: 400 }
      );
    }
    if ('rating' in body && body.rating !== null &&
        (typeof body.rating !== 'number' || body.rating < 1 || body.rating > 10)) {
      return NextResponse.json({ pesan: 'Rating harus angka 1 sampai 10.' }, { status: 400 });
    }

    if ('status' in body) film.status = body.status;
    if ('rating' in body) film.rating = body.rating;

    return NextResponse.json({ pesan: 'Data film berhasil diperbarui.', data: film }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/film/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftar = getSemuaFilm();
  if (!daftar.some((f) => f.id === Number(id))) return tidakDitemukan(id);
  setSemuaFilm(daftar.filter((f) => f.id !== Number(id)));
  return NextResponse.json({ pesan: `Film dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
