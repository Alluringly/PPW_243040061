import { NextResponse } from 'next/server';
import { getSemuaFilm, STATUS_VALID } from '@/lib/filmStore';

// GET /api/film, /api/film?cari=incep, /api/film?status=Selesai
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const status = (searchParams.get('status') || '').trim();

  let hasil = getSemuaFilm();
  if (kataKunci) hasil = hasil.filter((f) => f.judul.toLowerCase().includes(kataKunci));
  if (status && status !== 'Semua') hasil = hasil.filter((f) => f.status === status);

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/film
export async function POST(request) {
  try {
    const body = await request.json();
    const judul = String(body.judul || '').trim();
    const genre = String(body.genre || 'Lainnya').trim();
    const tahun = Number(body.tahun);
    const status = body.status || 'Ingin Ditonton';

    if (!judul) {
      return NextResponse.json({ pesan: 'Judul film wajib diisi.' }, { status: 400 });
    }
    if (!Number.isInteger(tahun) || tahun < 1888 || tahun > new Date().getFullYear() + 5) {
      return NextResponse.json({ pesan: 'Tahun rilis tidak valid.' }, { status: 400 });
    }
    if (!STATUS_VALID.includes(status)) {
      return NextResponse.json(
        { pesan: `Status harus salah satu dari: ${STATUS_VALID.join(', ')}.` },
        { status: 400 }
      );
    }

    const daftar = getSemuaFilm();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((f) => f.id)) + 1 : 1;
    const filmBaru = { id: idBaru, judul, genre, tahun, status, rating: null };
    daftar.push(filmBaru);

    return NextResponse.json({ pesan: 'Film berhasil ditambahkan.', data: filmBaru }, { status: 201 });
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}
