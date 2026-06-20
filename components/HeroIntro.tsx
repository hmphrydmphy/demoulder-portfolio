/**
 * Stage 1 of the two-stage hero — an ultra-minimal opening screen.
 * Centered wordmark, role line, and a one-line mission with lots of whitespace,
 * in the spirit of editorial studio sites. The detailed hero (photo, stats,
 * tools) lives in <Hero /> and reveals on first scroll.
 */
export default function HeroIntro() {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center px-6"
      style={{ minHeight: "100dvh", background: "var(--bg)" }}
    >
      {/* Name — small, top */}
      <span
        className="font-label absolute top-28 animate-fade-up"
        style={{ color: "var(--dim)", fontSize: "0.64rem" }}
      >
        Demoulder Humphrey Pimentel
      </span>

      {/* Role line */}
      <span
        className="font-label block mb-6 animate-fade-up delay-100"
        style={{ color: "var(--accent)", fontSize: "0.72rem" }}
      >
        Websites · Automations · Project Management
      </span>

      {/* Wordmark */}
      <h1
        className="font-display animate-fade-up delay-200"
        style={{
          fontSize: "clamp(6rem, 22vw, 20rem)",
          color: "var(--cream)",
          lineHeight: 0.86,
          letterSpacing: "0.01em",
        }}
      >
        HUMPS
      </h1>

      {/* Mission */}
      <p
        className="animate-fade-up delay-300 mt-8 max-w-xl"
        style={{
          color: "var(--cream-dim)",
          fontSize: "clamp(1rem, 2.2vw, 1.35rem)",
          lineHeight: 1.6,
        }}
      >
        I bring order to operational chaos — building the websites,
        automations, and systems that fast-moving teams run on.
      </p>

      {/* Scroll cue */}
      <div className="absolute bottom-10 flex flex-col items-center gap-2 animate-fade-up delay-500">
        <span className="font-label" style={{ fontSize: "0.58rem", color: "var(--dim)" }}>
          scroll
        </span>
        <div
          className="w-px h-12"
          style={{ background: "linear-gradient(to bottom, var(--accent), transparent)" }}
        />
      </div>
    </section>
  );
}
