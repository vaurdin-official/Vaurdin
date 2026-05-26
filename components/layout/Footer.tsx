import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] pt-16 pb-8">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="font-head text-2xl font-extrabold text-grad-primary tracking-[-0.02em]">
              Vaurdin
            </div>
            <p className="text-[0.88rem] mt-3 max-w-[240px] leading-[1.7] text-[var(--color-text-muted)]">
              Building digital solutions that scale. Your technology partner from ideation to launch and beyond.
            </p>
            <div className="flex gap-2.5 mt-5">
              <Link href="https://x.com/Vaurdin" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="X (Twitter)" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.207-6.807-5.957 6.807H2.422l7.732-8.835L2.75 2.25h6.969l4.734 6.267 5.469-6.267zM17.477 20.24h1.829L5.631 3.75H3.622l13.855 16.49z"/></svg>
              </Link>
              <Link href="https://www.linkedin.com/in/himanshu-himanshu-424490411?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>
              </Link>
              <Link href="https://www.instagram.com/vaurdintech?utm_source=qr&igsh=dmd5MHJiNncwMmph" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </Link>
              <Link href="https://github.com/vaurdin-official" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </Link>
              <Link href="https://www.facebook.com/share/18mXqLKUTN/" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a6 6 0 0 0-6 6v4h-2v4h2v6h4v-6h3l1-4h-4V8a2 2 0 0 1 2-2h1z"/></svg>
              </Link>
              <Link href="mailto:vaurdin@gmail.com" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-muted)] transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px] hover:text-[var(--color-text-primary)]" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </Link>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-head text-[0.92rem] font-bold mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/services" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">Web Development</Link></li>
              <li><Link href="/services" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">App Development</Link></li>
              <li><Link href="/services" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">Maintenance</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-head text-[0.92rem] font-bold mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              <li><Link href="/about" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">About Us</Link></li>
              <li><Link href="/portfolio" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">Portfolio</Link></li>
              <li><Link href="/contact" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">Careers</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-head text-[0.92rem] font-bold mb-4">Contact</h4>
            <ul className="flex flex-col gap-2.5">
              <li><a href="mailto:vaurdin@gmail.com" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">vaurdin@gmail.com</a></li>
              <li><a href="tel:+918796091105" className="text-[0.88rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-all">+91 8796091105</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-[var(--color-border)] pt-7 text-[0.83rem] text-[var(--color-text-muted)] gap-4">
          <div>
            &copy; {new Date().getFullYear()} <span className="font-semibold text-grad-primary">Vaurdin</span>. All rights reserved.
          </div>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-[var(--color-text-primary)] transition-all">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-[var(--color-text-primary)] transition-all">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
