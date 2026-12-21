"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const KATEGORI_VALID = ["Kuliah", "Pribadi", "Umum"];

function bacaKategori(nilai: FormDataEntryValue | null) {
  const k = String(nilai || "Umum");
  return KATEGORI_VALID.includes(k) ? k : "Umum";
}

// 1. READ: Mengambil seluruh catatan diurutkan dari yang terbaru
export async function getNotes() {
  return await prisma.note.findMany({
    orderBy: { createdAt: "desc" },
  });
}

// 2. CREATE: Menyimpan catatan baru (sekarang beserta kategori)
export async function createNote(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = bacaKategori(formData.get("category"));
  if (!title || !content) return;

  await prisma.note.create({
    data: { title, content, category },
  });
  revalidatePath("/");
}

// 3. UPDATE: Memperbarui judul, isi, dan kategori berdasarkan ID
export async function updateNote(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = bacaKategori(formData.get("category"));
  if (!id || !title || !content) return;

  await prisma.note.update({
    where: { id },
    data: { title, content, category },
  });
  revalidatePath("/");
}

// 4. DELETE: Menghapus catatan berdasarkan ID
export async function deleteNote(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.note.delete({ where: { id } });
  revalidatePath("/");
}
