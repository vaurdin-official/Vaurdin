"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blogs", path: "/blogs" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-[70px] flex items-center justify-between px-5 md:px-[clamp(20px,5vw,80px)] backdrop-blur-[18px] bg-[rgba(8,12,20,0.82)] border-b border-[var(--color-border)] transition-all duration-250",
          isScrolled && "shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2"
          aria-label="Vaurdin home"
        >
          <Image
            src="/logo-transparent.svg"
            alt="Vaurdin"
            width={42}
            height={42}
            priority
            className="h-10.5 w-auto"
          />
          <span className="font-head text-[1.45rem] font-extrabold text-grad-primary tracking-[-0.02em]">
            Vaurdin
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "px-4 py-2 rounded-lg text-[0.92rem] font-medium transition-all duration-250",
                  isActive
                    ? "text-[var(--color-text-primary)] bg-[var(--color-surface-default)]"
                    : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-default)]"
                )}
              >
                {link.name}
              </Link>
            );
          })}
          <Link
            href="/admin"
            className="px-4 py-2 rounded-lg text-[0.92rem] font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-default)] transition-all duration-250"
          >
            Admin
          </Link>
          <Link
            href="/contact"
            className="ml-2 px-[22px] py-[9px] bg-grad-primary text-white rounded-[10px] font-semibold transition-all duration-250 hover:opacity-90 hover:-translate-y-[1px]"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-[var(--color-text-primary)]"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 top-[70px] z-[40] bg-[rgba(8,12,20,0.97)] backdrop-blur-[20px] flex flex-col items-center justify-center gap-6 transition-all duration-300",
          isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            onClick={() => setIsMobileOpen(false)}
            className={cn(
              "font-head text-[1.6rem] font-bold transition-all duration-250",
              pathname === link.path ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
            )}
          >
            {link.name}
          </Link>
        ))}
        <Link
          href="/contact"
          onClick={() => setIsMobileOpen(false)}
          className={cn(
            "font-head text-[1.6rem] font-bold transition-all duration-250",
            pathname === "/contact" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          )}
        >
          Contact
        </Link>
        <Link
          href="/admin"
          onClick={() => setIsMobileOpen(false)}
          className={cn(
            "font-head text-[1.6rem] font-bold transition-all duration-250",
            pathname === "/admin" ? "text-[var(--color-text-primary)]" : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          )}
        >
          Admin
        </Link>
      </div>
    </>
  );
}
