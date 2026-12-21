import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/lib/menuStore';

// GET /api/menu/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const menu = getSemuaMenu().find((m) => m.id === Number(id));
  if (!menu) {
    return NextResponse.json({ pesan: `Menu dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }
  return NextResponse.json({ data: menu }, { status: 200 });
}

// PATCH /api/menu/:id  (versi diperketat untuk Latihan 1: harga tidak valid -> 400)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const menu = getSemuaMenu().find((m) => m.id === Number(id));
  if (!menu) {
    return NextResponse.json({ pesan: `Menu dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }

  try {
    const body = await request.json();

    if ('harga' in body && (typeof body.harga !== 'number' || !(body.harga > 0))) {
      return NextResponse.json({ pesan: 'Harga harus berupa angka lebih dari 0.' }, { status: 400 });
    }
    if ('tersedia' in body && typeof body.tersedia !== 'boolean') {
      return NextResponse.json({ pesan: 'Field tersedia harus true/false.' }, { status: 400 });
    }

    if (typeof body.tersedia === 'boolean') menu.tersedia = body.tersedia;
    if (typeof body.harga === 'number') menu.harga = body.harga;

    return NextResponse.json({ pesan: 'Data menu berhasil diperbarui.', data: menu }, { status: 200 });
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/menu/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarMenu = getSemuaMenu();
  if (!daftarMenu.some((m) => m.id === Number(id))) {
    return NextResponse.json({ pesan: `Menu dengan ID ${id} tidak ditemukan.` }, { status: 404 });
  }
  setSemuaMenu(daftarMenu.filter((m) => m.id !== Number(id)));
  return NextResponse.json({ pesan: `Menu dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
