import { type Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/contact/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Contact Vaurdin — Get in Touch for Digital Solutions",
  description: "Contact Vaurdin for web development, app development, or design inquiries. Have a project idea? Reach out to our team and let's discuss your digital needs.",
  keywords: "contact vaurdin, hire web developers, digital agency contact, get a quote, project inquiry",
  alternates: {
    canonical: "https://vaurdin.in/contact",
  },
  openGraph: {
    title: "Contact Vaurdin",
    description: "Have a project idea or just want to say hello? We'd love to hear from you.",
    url: "https://vaurdin.in/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">Get in Touch</SectionLabel>
          <h1 className="mb-4">
            Let&apos;s <span className="text-grad-primary">Talk</span>
          </h1>
          <p className="max-w-[560px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            Have a project idea or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <section className="py-24">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-[48px]">
            
            {/* Contact Info Pane */}
            <FadeIn>
              <h2 className="text-[2rem] mb-4">
                We&apos;re Here to <span className="text-grad-primary">Help</span>
              </h2>
              <p className="mb-8 text-[1rem] text-[var(--color-text-muted)]">
                Whether you have a question, a project brief, or just want to explore what&apos;s possible — reach out. We typically respond within a few hours.
              </p>

              <div className="flex gap-4 items-start mb-6">
                <div className="w-[44px] h-[44px] rounded-xl flex-shrink-0 bg-grad-soft border border-[rgba(79,110,247,0.2)] flex items-center justify-center text-[1.1rem] text-[var(--color-accent-primary)]">
                  <Mail size={20} />
                </div>
                <div>
                  <strong className="block mb-1 text-[0.95rem]">Email Us</strong>
                  <span className="text-[0.88rem] text-[var(--color-text-muted)]">vaurdin@gmail.com</span>
                </div>
              </div>
              
              <div className="flex gap-4 items-start mb-6">
                <div className="w-[44px] h-[44px] rounded-xl flex-shrink-0 bg-grad-soft border border-[rgba(79,110,247,0.2)] flex items-center justify-center text-[1.1rem] text-[var(--color-accent-primary)]">
                  <Phone size={20} />
                </div>
                <div>
                  <strong className="block mb-1 text-[0.95rem]">Call Us</strong>
                  <span className="text-[0.88rem] text-[var(--color-text-muted)]">+91 8796091105</span>
                </div>
              </div>
              
              <div className="flex gap-4 items-start mb-6">
                <div className="w-[44px] h-[44px] rounded-xl flex-shrink-0 bg-grad-soft border border-[rgba(79,110,247,0.2)] flex items-center justify-center text-[1.1rem] text-[var(--color-accent-primary)]">
                  <MapPin size={20} />
                </div>
                <div>
                  <strong className="block mb-1 text-[0.95rem]">Our Office</strong>
                  <span className="text-[0.88rem] text-[var(--color-text-muted)]">Faridabad, Haryana, India</span>
                </div>
              </div>
              
              <div className="flex gap-4 items-start mb-6">
                <div className="w-[44px] h-[44px] rounded-xl flex-shrink-0 bg-grad-soft border border-[rgba(79,110,247,0.2)] flex items-center justify-center text-[1.1rem] text-[var(--color-accent-primary)]">
                  <Clock size={20} />
                </div>
                <div>
                  <strong className="block mb-1 text-[0.95rem]">Business Hours</strong>
                  <span className="text-[0.88rem] text-[var(--color-text-muted)]">Mon–Fri, 9am–6pm PST</span>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-head text-[0.92rem] mb-3">Follow Us</h4>
                <div className="flex gap-2.5">
                  <Link href="https://www.instagram.com/vaurdintech?utm_source=qr&igsh=dmd5MHJiNncwMmph" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px]" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </Link>
                  <Link href="https://github.com/vaurdin-official" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px]" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </Link>
                  <Link href="https://www.facebook.com/share/18mXqLKUTN/" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px]" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a6 6 0 0 0-6 6v4h-2v4h2v6h4v-6h3l1-4h-4V8a2 2 0 0 1 2-2h1z"/></svg>
                  </Link>
                  <Link href="mailto:vaurdin@gmail.com" className="w-[42px] h-[42px] rounded-[10px] bg-[var(--color-surface-default)] border border-[var(--color-border)] flex items-center justify-center transition-all duration-250 hover:border-[var(--color-accent-primary)] hover:bg-[rgba(79,110,247,0.1)] hover:-translate-y-[2px]" aria-label="Email">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  </Link>
                </div>
              </div>

              <div className="mt-8 rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)]">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d224212.68354557522!2d77.2276224!3d28.59008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1779560457312!5m2!1sen!2sin" 
                  width="100%" 
                  height="300" 
                  style={{border:0}} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn delay={100}>
              <ContactForm />
            </FadeIn>

          </div>
        </div>
      </section>
    </>
  );
}
