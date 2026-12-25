import { createFileRoute } from "@tanstack/react-router";

import { ActivationFlow } from "@/components/site/ActivationFlow";
import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { buildPageSeo } from "@/config/site";

const description =
  "Aktivasi Alight Motion Premium: masukkan email, kirim link, salin link, lalu verifikasi.";

export const Route = createFileRoute("/aktivasi")({
  head: () =>
    buildPageSeo({
      title: "Aktivasi Akun | Alight Motion Premium",
      description,
      path: "/aktivasi",
    }),
  component: AktivasiPage,
});

const tips = [
  "Link verifikasi sering masuk ke folder Spam.",
  "Tahan tulisan 'Sign in to Alight Creative' lalu pilih Salin URL. Jangan langsung diklik.",
  "Link cuma berlaku 5 menit. Kalau habis, kirim ulang.",
];

function AktivasiPage() {
  return (
    <>
      <section className="mx-auto max-w-2xl px-5 pt-12 pb-8">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold sm:text-3xl">Aktivasi akun</h1>
          <ApiStatusDot />
        </div>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Ikuti lima langkah berurutan. Progres kamu tersimpan saat pindah ke Gmail.
        </p>
      </section>

      <section className="mx-auto max-w-2xl px-5 pb-10">
        <ActivationFlow />
      </section>

      <section className="mx-auto max-w-2xl px-5 pb-16">
        <h2 className="text-sm font-medium text-muted-foreground">Catatan</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed">
          {tips.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <AfterSuccess />
    </>
  );
}
