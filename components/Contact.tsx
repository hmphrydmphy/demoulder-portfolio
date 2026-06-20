"use client";

import ContactForm from "./ContactForm";
import {
  FaLinkedinIn,
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  const social = [
    { Icon: FaLinkedinIn, href: "https://www.linkedin.com/in/dhpimentel/", label: "LinkedIn" },
    { Icon: FaWhatsapp, href: "https://wa.me/639762608875", label: "WhatsApp" },
    { Icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
    { Icon: FaTiktok, href: "https://tiktok.com", label: "TikTok" },
    { Icon: FaEnvelope, href: "mailto:hmphrydmphy@gmail.com", label: "Email" },
  ];

  return (
    <section id="contact" className="section" style={{ background: "var(--surface)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        <div className="rule mb-20" />

        <div className="grid md:grid-cols-2 gap-20 items-start">

          {/* Left — heading + direct contact info */}
          <div className="reveal">
            <span className="font-label block mb-6" style={{ color: "var(--accent)" }}>Get in touch</span>
            <h2 className="font-display mb-8" style={{ fontSize: "clamp(3.5rem, 9vw, 8rem)", lineHeight: 0.88, color: "var(--cream)" }}>
              LET&apos;S<br />BUILD<br />SOMETHING.
            </h2>
            <p className="leading-relaxed max-w-sm mb-10" style={{ fontSize: "1rem", color: "var(--cream-dim)" }}>
              Need a website built, your operations automated, or a steady hand managing the project?
              Drop me a message — or reach out directly below.
            </p>

            <div className="flex flex-col gap-4">
              {[
                { label: "hmphrydmphy@gmail.com", href: "mailto:hmphrydmphy@gmail.com" },
                { label: "+63 976 260 8875", href: "https://wa.me/639762608875", external: true },
                { label: "linkedin.com/in/dhpimentel", href: "https://www.linkedin.com/in/dhpimentel/", external: true },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="font-label flex items-center gap-3 transition-colors"
                  style={{ fontSize: "0.72rem", color: "var(--cream-dim)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--cream-dim)")}
                >
                  <span style={{ color: "var(--accent)" }}>→</span>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — working contact form */}
          <div className="reveal">
            <span className="font-label block mb-5" style={{ fontSize: "0.62rem", color: "var(--dim)" }}>
              Send a message
            </span>
            <ContactForm />
          </div>

        </div>

        {/* Footer */}
        <div className="rule mt-20 mb-10" />
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-end gap-0.5">
            <span className="font-display text-xl tracking-widest" style={{ color: "var(--cream)" }}>HUMPS</span>
            <span className="font-display text-2xl" style={{ lineHeight: 1, color: "var(--accent)" }}>.</span>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {social.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="flex items-center justify-center transition-colors"
                style={{
                  width: "40px",
                  height: "40px",
                  border: "1px solid var(--border)",
                  borderRadius: "9999px",
                  color: "var(--cream-dim)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-accent)";
                  (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                  (e.currentTarget as HTMLElement).style.color = "var(--cream-dim)";
                }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>

          <span className="font-label text-center md:text-right" style={{ fontSize: "0.62rem", color: "var(--dim)" }}>
            © {new Date().getFullYear()} Demoulder Humphrey Pimentel · Rodriguez, Rizal, Philippines
          </span>
        </div>

      </div>
    </section>
  );
}
