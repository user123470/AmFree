import { StepList } from "@/components/site/StepList";
import { Link, createFileRoute } from "@tanstack/react-router";

import { AfterSuccess } from "@/components/site/AfterSuccess";
import { ApiStatusDot } from "@/components/site/ApiStatusDot";
import { Button } from "@/components/ui/button";
import { siteConfig, buildPageSeo } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () =>
    buildPageSeo({
      title: siteConfig.title,
      description: siteConfig.description,
      path: "/",
    }),
  component: Home,
});

const steps = [
  "Masukkan email aktif.",
  "Kirim link verifikasi.",
  "Salin link dari email (jangan langsung diklik).",
  "Verifikasi, selesai.",
];

function Home() {
  return (
    <>
      <section className="mx-auto max-w-2xl px-5 pt-16 pb-12 sm:pt-24">
        <ApiStatusDot />
        <h1 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
          Aktivasi Alight Motion Premium
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Gratis, tanpa install, tanpa ribet. Cukup email dan sedikit kesabaran.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/aktivasi">Mulai aktivasi</Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-5 pb-16">
        <h2 className="text-sm font-medium text-muted-foreground">Caranya</h2>
        <StepList items={steps} />
      </section>

      <AfterSuccess />
    </>
  );
}
