"use client";

import { useEffect, useRef } from "react";

/**
 * A private, heartfelt scroll experience — a hidden note for someone special.
 * Uses its own IntersectionObserver so the gentle reveals work even when the
 * page is reached via client-side navigation from the header.
 */
export default function ForYouExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>(".fy-reveal"));

    // Reveal anything already on screen immediately (so the opening shows on load).
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("fy-visible");
    });

    // Reveal the rest gently as they scroll into view.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("fy-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );
    els.forEach((el) => {
      if (!el.classList.contains("fy-visible")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="fy-root">
      {/* ── Opening ── */}
      <section className="fy-screen">
        <div className="fy-glow" aria-hidden="true" />
        <span className="fy-eyebrow fy-reveal">♥ &nbsp;For You</span>
        <h1 className="fy-title fy-reveal">
          For<br />You
        </h1>
        <p className="fy-lead fy-reveal">
          {"Close your eyes for a second… take one deep breath… and smile."}
        </p>
        <p className="fy-lead-dim fy-reveal">
          {"(Okay — open them, and read Number 1 first.) 💛"}
        </p>
        <div className="fy-scroll fy-reveal" aria-hidden="true">
          <span>scroll slowly</span>
          <span className="fy-line" />
        </div>
      </section>

      {/* ── The Rose ── */}
      <section className="fy-screen">
        <div className="fy-glow" aria-hidden="true" />
        <span className="fy-eyebrow fy-reveal">🌹&nbsp; The Rose</span>
        <h2 className="fy-h fy-reveal">Why I gave you<br />this rose today.</h2>
        <p className="fy-body fy-reveal">
          {"Not for any special reason — just today, because I want you to know something I don't say enough: I am always proud of you."}
        </p>
        <p className="fy-body fy-reveal">
          {"I see how hard you work, and how you do a great job every single day — even on the ordinary ones, even when no one's clapping. It never goes unnoticed by me."}
        </p>
        <p className="fy-body-accent fy-reveal">
          {"A rose fades, but how proud I am of you never will. 🤍"}
        </p>
      </section>

      {/* ── 01 ── */}
      <section className="fy-screen">
        <span className="fy-num fy-reveal">01</span>
        <h2 className="fy-h fy-reveal">Pray &amp; be thankful.</h2>
        <p className="fy-body fy-reveal">
          {"Pray, and be thankful for everything you have right now. Then pray for everything you want — every goal, every dream, no matter how long it takes to reach it."}
        </p>
        <p className="fy-body-accent fy-reveal">{"Just pray. 🙏"}</p>
      </section>

      {/* ── 02 ── */}
      <section className="fy-screen">
        <span className="fy-num fy-reveal">02</span>
        <h2 className="fy-h fy-reveal">I love you.</h2>
        <p className="fy-body fy-reveal">
          {"Always remember that I love you. Always — no matter what, no matter where, no matter how the day went."}
        </p>
        <p className="fy-body-accent fy-reveal">{"I love you. 💛"}</p>
      </section>

      {/* ── 03 ── */}
      <section className="fy-screen">
        <span className="fy-num fy-reveal">03</span>
        <h2 className="fy-h fy-reveal">Thank you.</h2>
        <p className="fy-body fy-reveal">
          {"Thank you for always taking care of us — for everything you do, seen and unseen, the big things and the little ones you think I never notice."}
        </p>
        <p className="fy-body-accent fy-reveal">{"I notice. 🤍"}</p>
      </section>

      {/* ── Quiet stretch (keeps the ending hidden) ── */}
      <section className="fy-screen fy-quiet">
        <p className="fy-whisper fy-reveal">{"keep scrolling…"}</p>
      </section>
      <section className="fy-screen fy-quiet">
        <p className="fy-whisper fy-reveal">{"almost there…"}</p>
      </section>
      <section className="fy-screen fy-quiet">
        <p className="fy-whisper fy-reveal">{"just a little more…"}</p>
      </section>

      {/* ── The ending ── */}
      <section className="fy-screen fy-end">
        <div className="fy-glow fy-glow-2" aria-hidden="true" />
        <span className="fy-eyebrow fy-reveal">♥ &nbsp;One last thing</span>
        <h2 className="fy-end-h fy-reveal">
          Now… go to my laptop —<br />
          <span className="fy-accent">the Legion.</span>
        </h2>
        <p className="fy-end-body fy-reveal">{"Look at the back. 🤍"}</p>
        <p className="fy-end-love fy-reveal">I love you.</p>
      </section>
    </div>
  );
}
