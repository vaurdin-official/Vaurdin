import { type Metadata } from "next";
import Link from "next/link";
import { FileText, Handshake, CreditCard, Ban, Scale } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { IconWrap } from "@/components/ui/IconWrap";

export const metadata: Metadata = {
  title: "Terms and Conditions — Vaurdin",
  description: "Terms and conditions for using Vaurdin's services and website. Read our policies and guidelines.",
  robots: "noindex, follow",
  alternates: {
    canonical: "https://vaurdin.in/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">Legal</SectionLabel>
          <h1 className="mb-4">
            Terms and <span className="text-grad-primary">Conditions</span>
          </h1>
          <p className="max-w-[620px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            These terms define how you can use our website and how project engagements are handled for design, development, and maintenance services.
          </p>
          <p className="mt-3 text-[0.85rem] text-[var(--color-text-muted)]">Last updated: April 21, 2026</p>
        </div>
      </div>

      <section className="py-10">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] space-y-8">
          <FadeIn>
            <Card>
              <IconWrap icon={FileText} />
              <h2 className="text-[1.5rem] mb-3">1. Scope of Use</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                By accessing this website, you agree to use it lawfully and not attempt to disrupt, reverse engineer, or misuse any part of it.
              </p>
              <p className="text-[var(--color-text-muted)]">
                Content on this site is for general information about Vaurdin services and may be updated without prior notice.
              </p>
            </Card>
          </FadeIn>

          <FadeIn delay={100}>
            <Card>
              <IconWrap icon={Handshake} />
              <h2 className="text-[1.5rem] mb-3">2. Service Engagements</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                Specific project terms, deliverables, milestones, and timelines are finalized in a separate proposal or service agreement.
              </p>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>Project work begins after scope confirmation and required initial payment.</li>
                <li>Timeline estimates depend on timely feedback and content from the client.</li>
                <li>Change requests outside the agreed scope may involve additional cost and time.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={200}>
            <Card>
              <IconWrap icon={CreditCard} />
              <h2 className="text-[1.5rem] mb-3">3. Payments and Refunds</h2>
              <ul className="list-disc pl-5 space-y-2 text-[var(--color-text-muted)]">
                <li>Payment terms are defined in the active proposal or contract.</li>
                <li>Invoices are due on the specified date and may incur delays in delivery if unpaid.</li>
                <li>Completed work and consumed effort are generally non-refundable unless otherwise agreed in writing.</li>
              </ul>
            </Card>
          </FadeIn>

          <FadeIn delay={300}>
            <Card>
              <IconWrap icon={Scale} />
              <h2 className="text-[1.5rem] mb-3">4. Intellectual Property</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                Unless a separate agreement states otherwise, final deliverables are transferred to the client after full payment.
              </p>
              <p className="text-[var(--color-text-muted)]">
                Vaurdin retains ownership of pre-existing tools, frameworks, and reusable internal components used during development.
              </p>
            </Card>
          </FadeIn>

          <FadeIn delay={400}>
            <Card>
              <IconWrap icon={Ban} />
              <h2 className="text-[1.5rem] mb-3">5. Limitation of Liability</h2>
              <p className="text-[var(--color-text-muted)] mb-4">
                To the maximum extent permitted by law, Vaurdin is not liable for indirect, incidental, or consequential damages resulting from use of this website or services.
              </p>
              <p className="text-[var(--color-text-muted)]">
                If you have questions about these terms, please contact us at{" "}
                <a className="text-[var(--color-accent-primary)] hover:underline" href="mailto:hello@vaurdin.in">
                  hello@vaurdin.in
                </a>{" "}
                or through our{" "}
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
