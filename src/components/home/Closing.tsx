import Image from "next/image";
import Link from "next/link";
import AskButton from "@/components/chat/AskButton";
import Icon from "@/components/ui/Icon";
import Lightbox from "@/components/ui/Lightbox";
import { SITE } from "@/content/site";
import s from "./Closing.module.css";

const FACTS = ["Based in Nigeria", "Works remotely", "Python", "TypeScript", "SQL", "n8n"];

const CERTS = [
  {
    title: "AI Automation · TechCrush",
    issued: "15-week program · issued 31 August 2026",
    id: "TEC-6BF8BE3F",
    src: "/media/certificate-techcrush.webp",
    alt: "TechCrush certificate of completion in AI Automation, awarded to Ifiok Michael Columba",
  },
  {
    title: "Cloud Computing · TechCrush",
    issued: "15-week program · issued 17 December 2026",
    id: "TEC-EE4975D1",
    src: "/media/certificate-techcrush-cloud.webp",
    alt: "TechCrush certificate of completion in Cloud Computing, awarded to Ifiok Michael Columba",
  },
];

/** Bio, facts and certificates. On /about the title is the page's h1. */
export function About({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="about" className={`wrap ${Heading === "h1" ? s.pageTop : "section"}`} aria-labelledby="about-title">
      <div className={s.about}>
        <div className={s.photoWrap} data-reveal>
          <div className={s.photo}>
            <Image
              src="/media/portrait.webp"
              alt="Ifiok Columba"
              width={819}
              height={1024}
              sizes="(max-width: 900px) 90vw, 460px"
              priority={Heading === "h1"}
            />
          </div>
        </div>

        <div className={s.aboutText}>
          <div data-reveal>
            <p className="eyebrow">About me</p>
            <Heading id="about-title" className={`h2 ${s.aboutTitle}`}>
              A little about <em>me</em>
            </Heading>
          </div>
          <p className="lead" data-reveal>
            I&rsquo;m Ifiok Columba, a software and AI automation engineer based in Nigeria, and I work remotely. A lot
            of what I build comes from what I see around me: businesses that run on WhatsApp, prices in naira,
            customers who chat in Pidgin, free-tier servers and internet that keeps dropping.
          </p>
          <p data-reveal>
            Before tech, I trained as a nurse. In 2026 I finished TechCrush&rsquo;s AI Automation program, and since then
            I&rsquo;ve gone from building workflows to building full products, with Python and TypeScript backends,
            Postgres databases that enforce their own rules, and evaluations that check the AI before anyone relies on
            it.
          </p>
          <ul role="list" className={s.facts} data-reveal>
            {FACTS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <ul role="list" className={s.certs}>
            {CERTS.map((c) => (
              <li key={c.id} className={`glass ${s.cert}`} data-reveal>
                <div className={s.certImg}>
                  <Lightbox src={c.src} alt={c.alt} width={1200} height={855} sizes="220px" fit="contain" />
                </div>
                <div>
                  <p className={s.certTitle}>{c.title}</p>
                  <p className={s.certMeta}>{c.issued}</p>
                  <p className={s.certMeta}>Credential {c.id}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The closing call to action on the home page. */
export function ContactBand() {
  return (
    <section className="wrap section" aria-labelledby="band-title">
      <div className={`glass ${s.band}`} data-reveal>
        <div>
          <h2 id="band-title" className={`h2 ${s.bandTitle}`}>
            Have a project <em>in mind?</em>
          </h2>
          <p className={s.bandText}>{SITE.availability}. Tell me what you need and I&rsquo;ll get back to you.</p>
        </div>
        <div className={s.bandActions}>
          <AskButton intent="booking" className="btn btn-primary">
            Book a call <Icon name="arrowRight" />
          </AskButton>
          <Link href="/contact" className="btn btn-ghost">
            Contact me
          </Link>
        </div>
      </div>
    </section>
  );
}
