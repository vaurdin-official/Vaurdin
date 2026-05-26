import { type Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Portfolio — Our Digital Projects & Case Studies",
  description: "Explore Vaurdin's portfolio of successful web and mobile projects. See case studies of digital solutions we've built for clients across industries.",
  keywords: "portfolio, case studies, web projects, mobile apps, digital solutions, client work, design portfolio",
  alternates: {
    canonical: "https://vaurdin.in/portfolio",
  },
  openGraph: {
    title: "Portfolio — Vaurdin's Digital Projects",
    description: "A selection of products we've designed, built, and launched.",
    url: "https://vaurdin.in/portfolio",
    type: "website",
  },
};

export default function PortfolioPage() {
  return (
    <>
      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">Our Work</SectionLabel>
          <h1 className="mb-4">
            Project <span className="text-grad-primary">Portfolio</span>
          </h1>
          <p className="max-w-[560px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            A selection of products we&apos;ve designed, built, and launched for clients across industries.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <PortfolioGrid />
        </div>
      </section>

      <div className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] text-center py-[100px]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <h2 className="mb-4">
            Have a Project in <span className="text-grad-primary">Mind?</span>
          </h2>
          <p className="max-w-[520px] mx-auto mb-9 text-[1.05rem] text-[var(--color-text-muted)]">
            We&apos;d love to add your project to this portfolio. Let&apos;s talk about what we can build together.
          </p>
          <div className="flex justify-center">
            <Link href="/contact">
              <Button variant="primary">Let&apos;s Talk &rarr;</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
