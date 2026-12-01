import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { footerNav } from "@/lib/navigation";
import { site } from "@/lib/site";

/** Cached at build/revalidation time so the footer stays fully static. */
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  return (
    <footer data-tone="dark" className="grain relative overflow-hidden bg-forest-deep text-ivory">
      <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="container-page relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-5">
            <Link href="/" aria-label={`${site.name} — home`} className="w-fit rounded-lg">
              <Logo tone="dark" />
            </Link>
            <p className="max-w-md font-display text-2xl leading-snug font-semibold tracking-tight text-ivory md:text-[1.75rem]">
              {site.tagline}
            </p>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-ivory/75">
              Sahaj (<span lang="hi">सहज</span>) means “easy” or “effortless” in Hindi. We design adaptive tools around
              the household objects Indian families use every day.
            </p>
            {site.contactEmail && (
              <a
                href={`mailto:${site.contactEmail}`}
                className="inline-flex min-h-11 w-fit items-center text-[0.9375rem] font-medium text-marigold underline-offset-4 hover:underline"
              >
                {site.contactEmail}
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-10 lg:col-span-7">
            {footerNav.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="eyebrow mb-3 text-ivory/70">{group.title}</h2>
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-10 items-center py-1 text-[0.9375rem] leading-snug text-ivory/85 transition-colors hover:text-marigold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 rounded-3xl bg-ivory/[0.05] p-6 ring-1 ring-ivory/10 sm:flex-row sm:items-start sm:gap-5 md:p-7">
          <ShieldCheck aria-hidden="true" className="size-6 shrink-0 text-marigold" />
          <p className="text-sm leading-relaxed text-ivory/75">
            <strong className="font-semibold text-ivory">Development disclosure.</strong> Sahaj Kit is developing
            assistive-product concepts. None of our designs is a clinically validated, certified or commercially
            available product, and nothing on this site is medical advice. Suitability depends on the individual and the
            household object.{" "}
            <Link href="/safety" className="font-medium text-marigold underline underline-offset-4 hover:text-ivory">
              Read our safety and transparency principles
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-sm text-ivory/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {site.supportingTagline}
          </p>
          <p>Designed with care in India.</p>
        </div>
      </div>
    </footer>
  );
}
