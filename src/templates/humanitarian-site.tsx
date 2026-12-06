"use client";
import { Navbar } from "@/components/ui/navbar";
import { Hero } from "@/components/ui/hero";
import { ServicesSection } from "@/components/ui/services-section";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { VolunteerSignup } from "@/components/ui/volunteer-signup";
import { DonationDemo } from "@/components/ui/donation-demo";
import { Testimonials } from "@/components/ui/testimonials";
import { Faq } from "@/components/ui/faq";
import { ContactForm } from "@/components/ui/contact-form";
import { SiteFooter } from "@/components/ui/site-footer";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { Locale } from "@/lib/i18n";

const T = {
  en: {
    brand: "Open Hands (fictional)",
    nav: ["Mission", "Programs", "Volunteer", "Donate", "Contact"],
    eyebrow: "Fictional non-profit · demo",
    title: "Every neighbour deserves a full table.",
    lead: "Open Hands is an invented organization used to demonstrate this template. Replace every word with your own.",
    cta: "Volunteer with us",
    progHead: "Programs",
    progs: [
      { name: "Food kits", text: "Weekly kits for 300 families (sample figure)." },
      { name: "Reading clubs", text: "After-school literacy support." },
      { name: "Health days", text: "Community check-ups with local clinics." },
    ],
    impact: ["meals shared", "volunteers", "communities"],
    vol: "Volunteer areas",
    areas: ["Teaching", "Logistics", "Health", "Fundraising"],
    volCta: "Sign me up",
    volThanks: (n: number) => `Thank you! ${n} area(s) noted (demo, nothing sent).`,
    donLegend: "Choose a donation amount",
    donCta: "Donate",
    donNote: "DEMONSTRATION: no payment is processed and nothing is stored.",
    donThanks: (a: string) => `Thank you! ${a} (simulated)`,
    testHead: "Voices",
    fict: "These testimonials are fictional examples.",
    quotes: [
      ["The reading club made Saturdays my daughter's favourite day.", "Sample Parent"],
      ["Volunteering here was simple and well organised.", "Sample Volunteer"],
    ],
    fictional: "Fictional",
    faqHead: "Questions",
    faq: [
      { q: "Is this a real organization?", a: "No. It is a fictional example built with OpenHumanity UI." },
      { q: "Can I reuse this template?", a: "Yes, under the MIT license." },
    ],
    contactHead: "Contact",
    cl: { name: "Name", email: "Email", message: "Message", send: "Send", required: "This field is required.", invalidEmail: "Enter a valid email.", sent: "Thanks! (demo: nothing was sent)" },
    legal: "Fictional organization. Synthetic content. MIT licensed template.",
    cols: ["About", "Help", "Legal"],
    links: ["Mission", "FAQ", "Privacy (example)"],
  },
  es: {
    brand: "Manos Abiertas (ficticia)",
    nav: ["Misión", "Programas", "Voluntariado", "Donar", "Contacto"],
    eyebrow: "ONG ficticia · demo",
    title: "Cada vecino merece una mesa llena.",
    lead: "Manos Abiertas es una organización inventada para demostrar esta plantilla. Reemplaza cada palabra por la tuya.",
    cta: "Sé voluntario",
    progHead: "Programas",
    progs: [
      { name: "Kits de alimentos", text: "Kits semanales para 300 familias (cifra de ejemplo)." },
      { name: "Clubes de lectura", text: "Apoyo de lectoescritura después de clases." },
      { name: "Jornadas de salud", text: "Chequeos comunitarios con clínicas locales." },
    ],
    impact: ["comidas compartidas", "voluntarios", "comunidades"],
    vol: "Áreas de voluntariado",
    areas: ["Enseñanza", "Logística", "Salud", "Recaudación"],
    volCta: "Quiero apuntarme",
    volThanks: (n: number) => `¡Gracias! ${n} área(s) anotadas (demo, no se envía nada).`,
    donLegend: "Elige un monto de donación",
    donCta: "Donar",
    donNote: "DEMOSTRACIÓN: no se procesa ningún pago ni se guarda nada.",
    donThanks: (a: string) => `¡Gracias! ${a} (simulado)`,
    testHead: "Voces",
    fict: "Estos testimonios son ejemplos ficticios.",
    quotes: [
      ["El club de lectura hizo de los sábados el día favorito de mi hija.", "Madre de ejemplo"],
      ["Ser voluntaria aquí fue sencillo y bien organizado.", "Voluntaria de ejemplo"],
    ],
    fictional: "Ficticio",
    faqHead: "Preguntas",
    faq: [
      { q: "¿Es una organización real?", a: "No. Es un ejemplo ficticio creado con OpenHumanity UI." },
      { q: "¿Puedo reutilizar esta plantilla?", a: "Sí, bajo licencia MIT." },
    ],
    contactHead: "Contacto",
    cl: { name: "Nombre", email: "Correo", message: "Mensaje", send: "Enviar", required: "Este campo es obligatorio.", invalidEmail: "Escribe un correo válido.", sent: "¡Gracias! (demo: no se envió nada)" },
    legal: "Organización ficticia. Contenido sintético. Plantilla con licencia MIT.",
    cols: ["Acerca de", "Ayuda", "Legal"],
    links: ["Misión", "Preguntas", "Privacidad (ejemplo)"],
  },
};

export default function HumanitarianSite({ lang }: { lang: Locale }) {
  const t = T[lang];
  const ids = ["mission", "programs", "volunteer", "donate", "contact"];
  return (
    <div>
      <Navbar brand={t.brand} items={t.nav.map((n, i) => ({ label: n, href: `#${ids[i]}`, current: i === 0 }))} menuLabel={lang === "en" ? "Menu" : "Menú"} />
      <div id="mission">
        <Hero as="h2" eyebrow={t.eyebrow} title={t.title} lead={t.lead} actions={<a href="#volunteer" className="inline-flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-ink">{t.cta}</a>} />
      </div>
      <div id="programs"><ServicesSection heading={t.progHead} items={t.progs} /></div>
      <section className="bg-surface2 py-12" aria-label="Impact">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3">
          <ScrollReveal><AnimatedCounter to={12840} suffix="+" label={t.impact[0]} /></ScrollReveal>
          <ScrollReveal delay={80}><AnimatedCounter to={96} label={t.impact[1]} /></ScrollReveal>
          <ScrollReveal delay={160}><AnimatedCounter to={14} label={t.impact[2]} /></ScrollReveal>
        </div>
      </section>
      <div id="volunteer" className="px-4 py-14">
        <VolunteerSignup heading={t.vol} cta={t.volCta} thanks={t.volThanks} areas={t.areas.map((a, i) => ({ value: String(i), label: a }))} />
      </div>
      <section id="donate" className="mx-auto max-w-6xl px-4 py-10">
        <DonationDemo legend={t.donLegend} amounts={[10, 25, 50]} cta={t.donCta} note={t.donNote} thanks={t.donThanks} />
      </section>
      <Testimonials heading={t.testHead} fictionalNote={t.fict} items={t.quotes.map(([quote, name]) => ({ quote, name, role: t.fictional }))} />
      <Faq heading={t.faqHead} items={t.faq} />
      <section id="contact" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-6 font-display text-3xl font-bold">{t.contactHead}</h2>
        <ContactForm labels={t.cl} />
      </section>
      <SiteFooter brand={t.brand} legal={t.legal} columns={[
        { title: t.cols[0], links: [{ label: t.links[0], href: "#mission" }] },
        { title: t.cols[1], links: [{ label: t.links[1], href: "#contact" }] },
        { title: t.cols[2], links: [{ label: t.links[2], href: "#contact" }] },
      ]} />
    </div>
  );
}
