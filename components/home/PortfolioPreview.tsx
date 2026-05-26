"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";

export function PortfolioPreview() {
  const projects = [
    {
      title: "MyShopTrix ERP",
      desc: "Custom business management and ERP billing platform built with React and Node.js. A web application designed for small retailers and shop owners to streamline inventory, billing, and business operations.",
      tags: ["Web", "React", "Node.js", "MongoDB" , "AWS"],
      image: "/myshoptrix.png",
      href: "https://myshoptrixserp.in",
    },
    {
      title: "Adhrit Technology",
      desc: "Industrial automation and IoT digital transformation platform with smart manufacturing solutions. A custom web application using Next.js focused on IIOT integration and software-driven control systems.",
      tags: ["Web", "NextJS", "Typescript"],
      image: "/adhrit.png",
      href: "https://www.adhrittechnologies.in/",
    },
    {
      title: "Portfolio",
      desc: "Professional portfolio website built with Vite and TypeScript. A modern, responsive web design showcasing developer projects, skills, and development experience.",
      tags: ["Web", "Vite", "TypeScript", "Vercel"],
      image: "/portfolio.png",
      href: "https://portfolio-management-chi.vercel.app",
    },
  ];

  return (
    <section className="bg-[var(--color-bg-alt)] border-y border-[var(--color-border)] py-10">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="flex justify-between items-end flex-wrap gap-4 mb-12">
          <div>
            <SectionLabel>Our Work</SectionLabel>
            <h2>
              Featured <span className="text-grad-primary">Projects</span>
            </h2>
          </div>
          <Link href="/portfolio">
            <Button variant="ghost">View All Projects &rarr;</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((proj, i) => (
            <FadeIn key={proj.title} delay={i * 100} className="h-full">
              <Link href={proj.href} className="block h-full">
                <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden transition-all duration-250 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)] hover:border-[rgba(79,110,247,0.4)] h-full flex flex-col">
                  <div className="h-[200px] w-full relative overflow-hidden shrink-0">
                    <Image
                      src={proj.image}
                      alt={`${proj.title} - Vaurdin portfolio - ${proj.desc}`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="text-[1.05rem] mb-1.5">{proj.title}</h3>
                    <p className="text-[0.85rem] text-[var(--color-text-muted)] flex-1">
                      {proj.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[0.73rem] font-semibold bg-[rgba(79,110,247,0.12)] text-[var(--color-accent-primary)] border border-[rgba(79,110,247,0.2)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
