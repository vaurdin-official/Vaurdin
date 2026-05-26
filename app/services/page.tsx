import { type Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceBlock } from "@/components/services/ServiceBlock";
import { Globe, Smartphone, Palette, Wrench } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Digital Services — Web Development, App Development & Design",
  description:
    "Vaurdin offers comprehensive digital services: custom web development, mobile app development, UI/UX design, and digital strategy for businesses.",
  keywords:
    "web development services, mobile app development, UI/UX design services, digital solutions, software development, design agency",
  alternates: {
    canonical: "https://vaurdin.in/services",
  },
  openGraph: {
    title: "Our Services — Web & App Development, Design",
    description:
      "End-to-end digital solutions designed for your business growth.",
    url: "https://vaurdin.in/services",
    type: "website",
  },
};

export default function ServicesPage() {
  const faqData = [
    {
      question: "What types of websites does Vaurdin build?",
      answer:
        "Vaurdin builds business websites, portfolios, landing pages, SaaS platforms, e-commerce websites, admin dashboards, and custom web applications tailored to your business goals.",
    },
    {
      question: "How much does website development cost in India?",
      answer:
        "Website pricing depends on features, design complexity, integrations, and timeline. A business website generally costs less than a custom web application or SaaS platform. Contact Vaurdin for a tailored estimate based on your requirements.",
    },
    {
      question: "How long does it take to build a website?",
      answer:
        "Most business websites take between 2–6 weeks depending on the number of pages, features, and revisions. Larger custom platforms and mobile apps can take longer.",
    },
    {
      question: "Does Vaurdin create mobile apps for Android and iOS?",
      answer:
        "Yes. Vaurdin develops cross-platform mobile applications for Android and iOS using modern frameworks, helping businesses launch faster with a single codebase.",
    },
    {
      question: "Can Vaurdin redesign my existing website?",
      answer:
        "Absolutely. If your current website looks outdated, loads slowly, or is not converting visitors into customers, Vaurdin can redesign it with a modern UI, better performance, and improved user experience.",
    },
    {
      question: "Will my website be SEO-friendly?",
      answer:
        "Yes. Every website we build follows SEO best practices including fast loading speed, mobile responsiveness, proper metadata, structured content, optimized images, and technical SEO fundamentals.",
    },
    {
      question: "Which technologies does Vaurdin use?",
      answer:
        "We work with modern technologies such as React.js, Next.js, Node.js, MongoDB, Firebase, WordPress, and React Native to build scalable digital products.",
    },
    {
      question: "Do you provide website maintenance after launch?",
      answer:
        "Yes. We provide post-launch support including bug fixes, updates, performance improvements, content changes, and ongoing maintenance based on project needs.",
    },
    {
      question: "Can Vaurdin build custom business software?",
      answer:
        "Yes. Beyond websites, Vaurdin develops custom digital solutions including booking systems, dashboards, CRM tools, business automation systems, and custom web applications.",
    },
    {
      question: "How do I start a project with Vaurdin?",
      answer:
        "Simply contact us with your idea or business requirement. We will discuss your goals, suggest the best technical approach, timeline, and provide a project estimate.",
    },
  ];

  const servicesData = [
    {
      icon: <Globe size={36} strokeWidth={1.5} />,
      iconLarge: <Globe size={80} strokeWidth={1.5} />,
      title: "Website",
      titleHighlight: "Development",
      desc: "We build custom, lightning-fast websites that rank, convert, and impress. From landing pages to complex web applications, we engineer digital experiences that drive results.",
      features: [
        "Fully custom design — no templates",
        "SEO-optimised architecture from day one",
        "99.9% uptime with global CDN delivery",
        "CMS integration (Sanity, Contentful, WordPress)",
        "E-commerce with Stripe / Shopify",
        "Core Web Vitals & performance-first code",
      ],
      priceHint: "Starting from $250",
      reverse: false,
    },
    {
      icon: <Smartphone size={36} strokeWidth={1.5} />,
      iconLarge: <Smartphone size={80} strokeWidth={1.5} />,
      title: "App",
      titleHighlight: "Development",
      desc: "Cross-platform and native mobile apps built for performance and user delight. We use Flutter and React Native to ship simultaneously to iOS and Android without compromising quality.",
      features: [
        "iOS & Android from a single codebase",
        "Native performance with Flutter/React Native",
        "Offline-first architecture",
        "Push notifications and in-app purchases",
        "App Store and Play Store submission",
        "Post-launch analytics integration",
      ],
      priceHint: "Starting from $500",
      reverse: true,
    },
    {
      icon: <Palette size={36} strokeWidth={1.5} />,
      iconLarge: <Palette size={80} strokeWidth={1.5} />,
      title: "UI/UX",
      titleHighlight: "Design",
      desc: "Beautiful, intuitive interfaces backed by user research and usability testing. We design systems that reduce friction and increase engagement across every touchpoint.",
      features: [
        "User research and persona development",
        "Wireframes, prototypes, and user flows",
        "Design systems and component libraries",
        "Accessibility-first (WCAG 2.1 AA)",
        "Figma source files delivered",
        "Usability testing and iteration",
      ],
      priceHint: "Starting from $150",
      reverse: false,
    },
    {
      icon: <Wrench size={36} strokeWidth={1.5} />,
      iconLarge: <Wrench size={80} strokeWidth={1.5} />,
      title: "Maintenance",
      titleHighlight: "& Support",
      desc: "Keep your digital products healthy, secure, and up-to-date with our dedicated support plans. We monitor, maintain, and improve your platform so you can focus on your business.",
      features: [
        "24/7 uptime monitoring and alerts",
        "Security patches and dependency updates",
        "Monthly performance reports",
        "Feature additions and enhancements",
        "Dedicated Slack channel support",
        "4-hour response SLA on critical issues",
      ],
      priceHint: "Plans from $20/month",
      reverse: true,
    },
  ];

  return (
    <>
      {/* JSON-LD FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema(faqData)),
        }}
      />

      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">What We Offer</SectionLabel>
          <h1 className="mb-4">
            Our <span className="text-grad-primary">Services</span>
          </h1>
          <p className="max-w-[560px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            End-to-end digital solutions crafted to help your business thrive in
            a competitive landscape.
          </p>
        </div>
      </div>

      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
        {servicesData.map((svc) => (
          <ServiceBlock key={svc.title} {...svc} />
        ))}
      </div>

      {/* FAQ Section */}
      <section className="py-24 bg-[var(--color-bg-default)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <div className="text-center mb-16">
            <SectionLabel justify="center">Questions & Answers</SectionLabel>
            <h2 className="mb-4">
              Frequently Asked{" "}
              <span className="text-grad-primary">Questions</span>
            </h2>
            <p className="max-w-[560px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
              Have questions about our web development, app development, or
              design services? Here are answers to commonly asked questions.
            </p>
          </div>

          <div className="space-y-4 max-w-[760px] mx-auto">
            {faqData.map((faq, index) => (
              <details key={index} className="border border-[var(--color-border)] rounded-lg p-5 cursor-pointer group hover:border-[rgba(79,110,247,0.4)] transition-colors">
                <summary className="font-semibold text-[1.05rem] select-none flex justify-between items-center">
                  <span>{faq.question}</span>
                  <span className="transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <p className="mt-4 text-[var(--color-text-muted)] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] text-center py-[100px]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <h2 className="mb-4">
            Not Sure Where to <span className="text-grad-primary">Start?</span>
          </h2>
          <p className="max-w-[520px] mx-auto mb-9 text-[1.05rem] text-[var(--color-text-muted)]">
            Book a free 30-minute discovery call. We&apos;ll help you figure out
            exactly what you need — no pressure, no commitment.
          </p>
          <div className="flex justify-center">
            <Link href="/contact">
              <Button variant="primary">Book a Free Call &rarr;</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
