"use client";

import Link from "next/link";
import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import Image from "next/image";
import { cn } from "@/lib/utils";

const allProjects = [
  {
    title: "MyShopTrix ERP",
    desc: "Custom business management and ERP billing platform built with React and Node.js. A web application designed for small retailers and shop owners to streamline inventory, billing, and business operations.",
    tags: ["Web", "React", "Node.js", "MongoDB", "AWS"],
    cat: "web",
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
  {
    title: "OmniQ Materials",
    desc: "Eco-friendly packaging platform and e-commerce website for sustainable paper bags and industrial packaging solutions across India. Custom web development with product catalog and online ordering.",
    tags: ["Web", "PHP", "Hostinger"],
    image: "/omniq.png",
    href: "https://omniqmaterials.com/",
  },
  {
    title: "AstroVidal",
    desc: "Spiritual guidance and wellness platform offering online astrology consultations, vastu advice, numerology services, and holistic life coaching. Built with Next.js for optimal performance and SEO.",
    tags: ["Next.js", "Web", "Vercel"],
    cat: "web",
    image: "/astro.png",
    href: "https://astrovidal.com",
  },
  {
    title: "Dashmesh Traders",
    desc: "Interior design and modular kitchen e-commerce platform showcasing premium furniture, CNC manufacturing capabilities, and modern home solutions. Custom React web development.",
    tags: ["React.js", "Web"],
    cat: "web",
    image: "/dashmesh.png",
    href: "https://dashmeshtraders.in/",
  },
  {
    title: "Mentrova Health",
    desc: "Mental wellness and mental health platform with AI-powered emotional support, online counsellor connectivity, and secure telehealth services. React and Node.js web and mobile application.",
    tags: ["ReactJS", "Node.js","MongoDB"],
    cat: "web",
    image: "/mentrova.png",
    href: "https://www.mentrova.health",
  },
];

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Web", value: "web" },
  { label: "Apps", value: "app" },
  { label: "Design", value: "design" },
];

export function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredProjects = allProjects.filter((p) =>
    activeFilter === "all" ? true : p.cat === activeFilter,
  );

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={cn(
              "px-5 py-2 rounded-lg text-[0.88rem] font-semibold transition-all duration-250 border",
              activeFilter === filter.value
                ? "bg-grad-primary text-white border-transparent"
                : "bg-[var(--color-surface-default)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:bg-grad-primary hover:text-white hover:border-transparent",
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((proj, i) => (
          /* Using math.random key for forced remount animation on filter change */
          <FadeIn
            key={`${proj.title}-${activeFilter}`}
            delay={i * 100}
            className="h-full"
          >
            <Link href={proj.href} className="block h-full">
              <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden transition-all duration-250 hover:-translate-y-1.5 hover:shadow-[var(--shadow-glow)] hover:border-[rgba(79,110,247,0.4)] h-full flex flex-col">
                <div className="h-[200px] w-full relative overflow-hidden shrink-0">
                  <Image
                    src={proj.image}
                    alt={`${proj.title} - Vaurdin portfolio project - ${proj.desc}`}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-[1.05rem] mb-2">{proj.title}</h3>
                  <p className="text-[0.88rem] text-[var(--color-text-muted)] mb-3.5 flex-1">
                    {proj.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[0.73rem] font-semibold bg-[var(--color-surface-hover)] text-[var(--color-text-muted)]"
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
    </>
  );
}
