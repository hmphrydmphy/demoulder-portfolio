import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { offers, getOffer } from "@/lib/offers";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return { title: "Not Found" };

  const url = `/services/${offer.slug}`;
  return {
    title: offer.seoTitle,
    description: offer.seoDescription,
    keywords: offer.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: offer.seoTitle,
      description: offer.seoDescription,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: offer.seoTitle,
      description: offer.seoDescription,
    },
  };
}

export default async function OfferPage({ params }: Props) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();

  // Structured data — helps Google show the page as a rich result.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: offer.navLabel,
        description: offer.seoDescription,
        serviceType: offer.eyebrow,
        provider: {
          "@type": "Person",
          name: "Demoulder Humphrey Pimentel",
          alternateName: "Humps",
          url: "https://humps.pro",
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "FAQPage",
        mainEntity: offer.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main style={{ background: "var(--bg)", minHeight: "100dvh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── Hero ── */}
      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-12 pt-40 pb-24">
          <Link
            href="/services"
            className="font-label inline-flex items-center gap-2 mb-10"
            style={{ fontSize: "0.62rem", color: "var(--dim)" }}
          >
            ← All Services
          </Link>
          <span className="font-label block mb-5" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
            {offer.eyebrow}
          </span>
          <h1
            className="font-display mb-8"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)", lineHeight: 0.95, color: "var(--cream)", maxWidth: "880px" }}
          >
            {offer.headline}
          </h1>
          <p style={{ fontSize: "1.1rem", color: "var(--cream-dim)", maxWidth: "620px", lineHeight: 1.8 }}>
            {offer.subhead}
          </p>
          <div className="flex flex-wrap gap-3 mt-10">
            <Link href="/contact" className="btn-primary">Book a Call</Link>
            <Link href="/work" className="btn-ghost">See My Work</Link>
          </div>
        </div>
      </div>

      {/* ── The problem ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div className="reveal">
            <span className="font-label block mb-5" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
              Sound familiar?
            </span>
            <p style={{ fontSize: "1.05rem", color: "var(--cream-dim)", lineHeight: 1.8 }}>
              {offer.intro}
            </p>
          </div>
          <ul className="reveal-stagger flex flex-col" style={{ borderTop: "1px solid var(--border)" }}>
            {offer.painPoints.map((p) => (
              <li
                key={p}
                className="flex items-start gap-4 py-5"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <span style={{ color: "var(--accent)", fontSize: "0.9rem", marginTop: "1px", flexShrink: 0 }}>✕</span>
                <span style={{ fontSize: "0.98rem", color: "var(--cream-dim)", lineHeight: 1.6 }}>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── What you get ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 border-b" style={{ borderColor: "var(--border)" }}>
        <span className="font-label block mb-12 reveal" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
          What you get
        </span>
        <div className="reveal-stagger grid md:grid-cols-2 gap-px" style={{ background: "var(--border)" }}>
          {offer.includes.map((inc) => (
            <div key={inc.title} className="p-8" style={{ background: "var(--bg)" }}>
              <h3 className="font-display mb-3" style={{ fontSize: "1.3rem", lineHeight: 1.1, color: "var(--cream)" }}>
                {inc.title}
              </h3>
              <p style={{ fontSize: "0.92rem", color: "var(--cream-dim)", lineHeight: 1.65 }}>{inc.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Process ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 border-b" style={{ borderColor: "var(--border)" }}>
        <span className="font-label block mb-12 reveal" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
          How it works
        </span>
        <div className="reveal-stagger grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {offer.process.map((step, i) => (
            <div key={step.title}>
              <div className="font-display mb-3" style={{ fontSize: "2.2rem", color: "var(--accent)", lineHeight: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display mb-2" style={{ fontSize: "1.15rem", color: "var(--cream)" }}>
                {step.title}
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--cream-dim)", lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Outcomes ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 border-b" style={{ borderColor: "var(--border)" }}>
        <span className="font-label block mb-12 reveal" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
          The outcome
        </span>
        <div className="reveal-stagger grid sm:grid-cols-2 gap-px" style={{ background: "var(--border)" }}>
          {offer.outcomes.map((o) => (
            <div key={o} className="flex items-start gap-4 p-8" style={{ background: "var(--bg)" }}>
              <span style={{ color: "var(--accent)", fontSize: "1rem", marginTop: "1px", flexShrink: 0 }}>✓</span>
              <span style={{ fontSize: "1rem", color: "var(--cream)", lineHeight: 1.6 }}>{o}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── FAQ ── */}
      <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 border-b" style={{ borderColor: "var(--border)" }}>
        <span className="font-label block mb-12 reveal" style={{ color: "var(--accent)", fontSize: "0.68rem" }}>
          Questions
        </span>
        <div className="reveal-stagger flex flex-col" style={{ borderTop: "1px solid var(--border)" }}>
          {offer.faqs.map((f) => (
            <div key={f.q} className="py-8" style={{ borderBottom: "1px solid var(--border)" }}>
              <h3 className="mb-3" style={{ fontSize: "1.05rem", color: "var(--cream)", fontWeight: 600 }}>
                {f.q}
              </h3>
              <p style={{ fontSize: "0.95rem", color: "var(--cream-dim)", lineHeight: 1.75, maxWidth: "720px" }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <div style={{ background: "var(--accent)" }}>
        <div className="max-w-5xl mx-auto px-6 md:px-12 py-24 text-center">
          <h2
            className="font-display mb-8"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 0.95, color: "#1a1305" }}
          >
            {offer.ctaHeadline}
          </h2>
          <Link
            href="/contact"
            className="inline-block font-label"
            style={{
              background: "var(--bg)",
              color: "var(--cream)",
              fontSize: "0.72rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              padding: "1rem 2.5rem",
            }}
          >
            Book a Call
          </Link>
        </div>
      </div>
    </main>
  );
}
