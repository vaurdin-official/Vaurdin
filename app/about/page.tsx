import { type Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeIn } from "@/components/ui/FadeIn";
import { Card } from "@/components/ui/Card";
import { IconWrap } from "@/components/ui/IconWrap";
import { Target, Telescope, Zap, Search, Handshake, Brain, Briefcase, Frame, Code, Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "About Vaurdin — Digital Solutions Team",
  description: "Meet the team of engineers, designers, and strategists at Vaurdin building innovative digital solutions. Learn about our expertise, values, and mission.",
  keywords: "about vaurdin, digital agency team, web developers, software engineers, design studio",
  alternates: {
    canonical: "https://vaurdin.in/about",
  },
  openGraph: {
    title: "About Vaurdin — Digital Solutions Team",
    description: "Meet the team building digital solutions that scale.",
    url: "https://vaurdin.in/about",
    type: "website",
  },
};

export default function AboutPage() {
  const values = [
    {
      icon: Zap,
      title: "Speed Without Compromise",
      desc: "We move fast and ship often — but never at the cost of quality.",
    },
    {
      icon: Search,
      title: "Radical Transparency",
      desc: "Open timelines, honest feedback, clear pricing. Always.",
    },
    {
      icon: Handshake,
      title: "Partnership First",
      desc: "We treat your business goals as our own — not just another ticket.",
    },
    {
      icon: Brain,
      title: "Continuous Learning",
      desc: "Technology evolves. We stay ahead so our clients always benefit from the best.",
    },
  ];


  return (
    <>
      {/* Hero */}
      <div className="pt-[calc(70px+15px)] pb-[15px] text-center bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel justify="center">Who We Are</SectionLabel>
          <h1 className="mb-4">
            About <span className="text-grad-primary">Vaurdin</span>
          </h1>
          <p className="max-w-[560px] mx-auto text-[1.05rem] text-[var(--color-text-muted)]">
            We&apos;re a team of passionate engineers, designers, and strategists building the digital future — one product at a time.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-10">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)]">
          <SectionLabel>Our Purpose</SectionLabel>
          <h2>
            Mission & <span className="text-grad-primary">Vision</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            <FadeIn>
              <Card className="h-full">
                <IconWrap icon={Target} />
                <h3 className="text-[1.4rem] mb-3.5">Our Mission</h3>
                <p className="text-[var(--color-text-muted)]">
                  To democratise access to world-class digital products by delivering exceptional quality at every budget level. We believe every business — from scrappy startups to established enterprises — deserves technology that truly works for them.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={100}>
              <Card className="h-full">
                <IconWrap icon={Telescope} />
                <h3 className="text-[1.4rem] mb-3.5">Our Vision</h3>
                <p className="text-[var(--color-text-muted)]">
                  To be the most trusted digital partner for growing businesses globally. We envision a world where great technology is no longer a luxury, but a foundation that any ambitious team can build upon.
                </p>
              </Card>
            </FadeIn>
          </div>

          <div className="mt-24">
            <SectionLabel>What Drives Us</SectionLabel>
            <h2>
              Our Core <span className="text-grad-primary">Values</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
              {values.map((v, i) => (
                <FadeIn key={v.title} delay={i * 100}>
                  <Card className="text-center p-6 h-full cursor-default">
                    <div className="text-[2rem] mb-3 inline-block text-[var(--color-accent-primary)]">
                      <v.icon size={36} />
                    </div>
                    <h4 className="text-[1rem] mb-2">{v.title}</h4>
                    <p className="text-[0.83rem] text-[var(--color-text-muted)]">{v.desc}</p>
                  </Card>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-10">
        <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] text-center">
          <SectionLabel justify="center">By the Numbers</SectionLabel>
          <h2>
            Vaurdin <span className="text-grad-primary">by the Numbers</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
            <FadeIn>
              <Card className="text-center">
                <span className="font-head text-[2.8rem] font-extrabold text-grad-primary block">50+</span>
                <h3 className="my-3 text-[1.2rem]">Projects Delivered</h3>
                <p className="text-[var(--color-text-muted)]">Currently Working with Indian Clients but love to go global </p>
              </Card>
            </FadeIn>
            <FadeIn delay={100}>
              <Card className="text-center">
                <span className="font-head text-[2.8rem] font-extrabold text-grad-primary block">$4k</span>
                <h3 className="my-3 text-[1.2rem]">Client Revenue Generated</h3>
                <p className="text-[var(--color-text-muted)]">Measurable business impact from the products we&apos;ve built.</p>
              </Card>
            </FadeIn>
            <FadeIn delay={200}>
              <Card className="text-center">
                <span className="font-head text-[2.8rem] font-extrabold text-grad-primary block">3 yrs</span>
                <h3 className="my-3 text-[1.2rem]">In the Industry</h3>
                <p className="text-[var(--color-text-muted)]">Building trust, expertise, and lasting client relationships since 2019.</p>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
