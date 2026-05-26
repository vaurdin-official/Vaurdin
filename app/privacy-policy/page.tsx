import { type Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Database, Lock, UserCheck, Mail } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { IconWrap } from "@/components/ui/IconWrap";

export const metadata: Metadata = {
  title: "Privacy Policy — Vaurdin",
  description: "Vaurdin's privacy policy outlines how we collect, use, and protect your personal data. Your privacy is important to us.",
  robots: "noindex, follow",
  alternates: {
    canonical: "https://vaurdin.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">Legal</SectionLabel>
          <h1 className="mb-4">
            Privacy <span className="text-grad-primary">Policy</span>
          </h1>
          <p className="max-w-[620px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            We value your privacy and are committed to protecting your personal information while delivering web development, app development, design, and maintenance services.
          </p>
          <p className="mt-3 text-[0.85rem] text-[var(--color-text-muted)]">Last updated: April 21, 2026</p>
        </div>
      </div>

      <section className="py-10">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] space-y-8">
          <FadeIn>
            <Card>
              <IconWrap icon={ShieldCheck} />
              <h2 className="text-[1.5rem] mb-3">1. Information We Collect</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                We collect only the information required to respond to your inquiries, deliver services, and improve your experience.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>Contact details such as name, email address, phone number, and company name submitted via forms.</li>
                <li>Project-related information you share during discovery calls, proposals, and ongoing collaboration.</li>
                <li>Basic technical data like browser type, pages visited, referral source, and device information.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={100}>
            <Card>
              <IconWrap icon={Database} />
              <h2 className="text-[1.5rem] mb-3">2. How We Use Your Data</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                Your data is used to provide better service quality, smoother communication, and reliable project delivery.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>To respond to inquiries and prepare accurate project proposals.</li>
                <li>To deliver, maintain, and improve websites, apps, and design systems we build for clients.</li>
                <li>To send service updates, invoices, and support communication.</li>
                <li>To improve website performance, content relevance, and user experience.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={200}>
            <Card>
              <IconWrap icon={Lock} />
              <h2 className="text-[1.5rem] mb-3">3. Data Security and Retention</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                We use practical safeguards to secure your data and limit access to authorized team members only.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>Encrypted tools and secure project workspaces for communication and delivery.</li>
                <li>Role-based access to internal systems and client resources.</li>
                <li>Data is retained only for as long as necessary for service delivery, legal compliance, or dispute resolution.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={300}>
            <Card>
              <IconWrap icon={UserCheck} />
              <h2 className="text-[1.5rem] mb-3">4. Your Rights</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                Depending on your location, you may have rights regarding access, correction, deletion, and portability of personal data.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>Request access to the personal information we hold about you.</li>
                <li>Request correction of incomplete or inaccurate data.</li>
                <li>Request deletion of data where legally permissible.</li>
                <li>Withdraw consent for optional communications at any time.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={400}>
            <Card>
              <IconWrap icon={Mail} />
              <h2 className="text-[1.5rem] mb-3">5. Contact for Privacy Requests</h2>
              <p className="text-[var(--color-text-muted)]">
                For privacy-related questions or requests, email us at{" "}
                <a className="text-[var(--color-accent-primary)] hover:underline" href="mailto:hello@vaurdin.in">
                  hello@vaurdin.in
                </a>{" "}
                or visit our{" "}
                <Link href="/contact" className="text-[var(--color-accent-primary)] hover:underline">
                  contact page
                </Link>
                .
              </p>
            </Card>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
