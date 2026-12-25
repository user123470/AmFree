import { StepList } from "@/components/site/StepList";
const steps = [
  "Pakai email yang sama dengan yang kamu masukkan di sini.",
  "Buka aplikasi Alight Motion, lalu login dengan akun itu.",
  "Cek status membership di profil.",
  "Kalau belum berubah, tunggu sebentar lalu cek lagi.",
];

export function AfterSuccess() {
  return (
    <section className="mx-auto max-w-2xl px-5 pb-16">
      <h2 className="text-sm font-medium text-muted-foreground">Setelah berhasil</h2>
      <StepList items={steps} />
      <p className="mt-5 text-sm text-muted-foreground">
        Kami nggak pernah minta password, token, atau credential.
      </p>
    </section>
  );
}
