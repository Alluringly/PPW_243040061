import "./globals.css";

export const metadata = {
  title: "TugasKu - Tugas Modul 5 Praktikum Web",
  description: "To-Do List Mahasiswa dengan Next.js, Prisma ORM, dan Supabase",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
