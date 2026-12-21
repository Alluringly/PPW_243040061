"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

const PRIORITAS_VALID = ["Rendah", "Sedang", "Tinggi"];

function bacaPrioritas(nilai: FormDataEntryValue | null) {
  const p = String(nilai || "Sedang");
  return PRIORITAS_VALID.includes(p) ? p : "Sedang";
}

function bacaTanggal(nilai: FormDataEntryValue | null) {
  const d = new Date(String(nilai || ""));
  return Number.isNaN(d.getTime()) ? null : d;
}

// READ + SEARCH: ambil tugas, opsional difilter dengan kata kunci (contains)
export async function getTasks(q?: string) {
  const kata = (q ?? "").trim();
  return await prisma.task.findMany({
    where: kata
      ? { judul: { contains: kata, mode: "insensitive" } }
      : undefined,
    orderBy: [{ selesai: "asc" }, { deadline: "asc" }],
  });
}

// CREATE: tambah tugas baru
export async function createTask(formData: FormData) {
  const judul = String(formData.get("judul") || "").trim();
  const deadline = bacaTanggal(formData.get("deadline"));
  const prioritas = bacaPrioritas(formData.get("prioritas"));
  if (!judul || !deadline) return;

  await prisma.task.create({ data: { judul, deadline, prioritas } });
  revalidatePath("/");
}

// UPDATE: ubah judul, deadline, dan prioritas
export async function updateTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const judul = String(formData.get("judul") || "").trim();
  const deadline = bacaTanggal(formData.get("deadline"));
  const prioritas = bacaPrioritas(formData.get("prioritas"));
  if (!id || !judul || !deadline) return;

  await prisma.task.update({
    where: { id },
    data: { judul, deadline, prioritas },
  });
  revalidatePath("/");
}

// UPDATE: tandai selesai / belum selesai
export async function toggleTask(formData: FormData) {
  const id = Number(formData.get("id"));
  const selesaiSekarang = formData.get("selesai") === "true";
  if (!id) return;

  await prisma.task.update({
    where: { id },
    data: { selesai: !selesaiSekarang },
  });
  revalidatePath("/");
}

// DELETE: hapus tugas
export async function deleteTask(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}
