import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Video,
  Youtube,
} from "lucide-react";
import { VideoCard } from "@/components/video-card";
import { absoluteUrl, clinic, pricing, shareImage, treatments, waLink } from "@/lib/clinic";
import { testimonialVideos } from "@/lib/media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anita Devi Spine & Joints Centre | Ghaziabad" },
      {
        name: "description",
        content:
          "Physiotherapy, spine and joint care in Chander Nagar, Ghaziabad with Dr. Mukesh Kumar Sharma.",
      },
      { property: "og:title", content: "Anita Devi Spine & Joints Centre | Ghaziabad" },
      {
        property: "og:description",
        content: "Personal, practical care for spine, joint and movement concerns.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: absoluteUrl("/") },
      { property: "og:site_name", content: clinic.name },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: absoluteUrl("/") }],
  }),
  component: Home,
});

const schema = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "LocalBusiness"],
  name: clinic.name,
  description: "Spine, joint and physiotherapy care in Chander Nagar, Ghaziabad.",
  url: absoluteUrl("/"),
  image: shareImage.url,
  sameAs: [clinic.youtube],
  telephone: clinic.phones.map((p) => `+91${p}`),
  address: {
    "@type": "PostalAddress",
    streetAddress: "B-7, Block B, Chander Nagar, Surya Nagar",
    addressLocality: "Ghaziabad",
    addressRegion: "UP",
    postalCode: "201011",
    addressCountry: "IN",
  },
  medicalSpecialty: "PhysicalTherapy",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "16:30",
      closes: "20:00",
    },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "13:00" },
  ],
  employee: { "@type": "Person", name: clinic.doctor, jobTitle: "Lead clinician" },
};

const carePoints = [
  "A careful first consultation",
  "A plan explained in plain language",
  "Hands-on and technology-assisted care",
  "A team that keeps your next step clear",
];

function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      <section className="hero-clinic">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow text-accent">Spine · joint · movement care</p>
            <h1 className="mt-5 max-w-xl text-4xl leading-[1.08] font-semibold tracking-tight text-foreground sm:text-6xl">
              A steadier way back to movement.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Personal, practical care for back, neck and joint concerns in Chander Nagar, Ghaziabad.
              Meet {clinic.doctor} and begin with a consultation that makes the next step clear.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-base btn-primary">
                <Stethoscope className="h-4 w-4" /> Book a consultation
              </Link>
              <a
                href={waLink(`Hello, I want to book an appointment at ${clinic.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="btn-base btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp the centre
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-current text-amber-500" /> 5.0 Google rating</span>
              <span className="inline-flex items-center gap-2"><HeartPulse className="h-4 w-4 text-accent" /> {clinic.experience}</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent" /> Clear fees</span>
            </div>
          </div>

          <div className="relative">
            <div className="hero-image-frame">
              <img
                src="/media/photos/clinic-entrance-view.jpg"
                alt="Inside Anita Devi Spine & Joints Centre"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hero-note">
              <p className="eyebrow text-accent">Visit the centre</p>
              <p className="mt-2 font-display text-base font-semibold">B-7, Chander Nagar, Ghaziabad</p>
              <p className="mt-1 text-sm text-muted-foreground">Mon–Sat · 9:30 AM–1 PM, 4:30–8 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="container-page grid gap-8 py-8 md:grid-cols-3">
          <div><p className="eyebrow text-muted-foreground">Start here</p><p className="mt-2 font-display text-lg font-semibold">Tell us where it hurts and what you need.</p></div>
          <div><p className="eyebrow text-muted-foreground">Care that fits</p><p className="mt-2 font-display text-lg font-semibold">Physiotherapy, manual therapy, acupuncture and more.</p></div>
          <div><p className="eyebrow text-muted-foreground">Stay informed</p><p className="mt-2 font-display text-lg font-semibold">Know the fee, timing and next appointment.</p></div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="eyebrow text-accent">A considered first visit</p>
            <h2 className="mt-3 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
              Care begins with listening.
            </h2>
            <p className="mt-5 max-w-md leading-7 text-muted-foreground">
              Every person arrives with a different routine, history and goal. We take time to understand
              the problem before suggesting a path forward.
            </p>
            <Link to="/about" className="btn-base btn-outline mt-7">
              Meet Dr. Sharma <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {carePoints.map((point, index) => (
              <div key={point} className="care-point">
                <span className="care-index">0{index + 1}</span>
                <CheckCircle2 className="h-5 w-5 text-accent" />
                <p className="mt-3 font-display text-lg font-semibold">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-ink py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="eyebrow text-teal-200">Care pathways</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Support for the way you move through the day.
              </h2>
            </div>
            <Link to="/treatments" className="btn-base btn-dark-outline">View all treatments <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
            {treatments.map((treatment) => (
              <article key={treatment.slug} className="care-pathway">
                <div className="flex items-center justify-between">
                  {treatment.slug === "tele-health" ? <Video className="h-5 w-5 text-teal-200" /> : <Sparkles className="h-5 w-5 text-teal-200" />}
                  <span className="text-xs font-semibold tracking-[0.18em] text-white/45">CARE 0{treatments.indexOf(treatment) + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold text-white">{treatment.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/65">{treatment.conditions}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {treatment.modalities.map((modality) => <span key={modality} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">{modality}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="eyebrow text-accent">Fees</p><h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Simple to understand. Easy to plan.</h2></div>
          <Link to="/pricing" className="btn-base btn-outline">See full fee list <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pricing.map((item) => (
            <div key={item.label} className={`fee-card ${item.featured ? "fee-card-featured" : ""}`}>
              {item.featured && <p className="eyebrow text-accent">Most chosen</p>}
              <p className="mt-2 text-sm font-semibold text-muted-foreground">{item.label}</p>
              <p className="mt-4 font-display text-4xl font-semibold text-primary-deep">{item.price}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-accent" /> Fees are confirmed by the centre. Payments are made in advance.</p>
      </section>

      <section className="section-warm py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><p className="eyebrow text-accent">Patient voices</p><h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Hear from people who visited the centre.</h2></div>
            <div className="flex flex-wrap gap-3">
              <Link to="/gallery" className="btn-base btn-outline">View gallery</Link>
              <a href={clinic.youtube} target="_blank" rel="noopener noreferrer" className="btn-base btn-youtube"><Youtube className="h-4 w-4" /> YouTube channel</a>
            </div>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonialVideos.map((video) => <li key={video.src}><VideoCard video={video} /></li>)}
          </ul>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="appointment-panel">
          <div className="max-w-xl">
            <p className="eyebrow text-teal-200">Make the first step</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Ready to talk through what is bothering you?</h2>
            <p className="mt-4 leading-7 text-white/70">Call the centre, send a WhatsApp message or choose a consultation time online.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-base btn-light"><Stethoscope className="h-4 w-4" /> Book appointment</Link>
            <a href={`tel:+91${clinic.phones[0]}`} className="btn-base btn-dark-outline"><Phone className="h-4 w-4" /> Call ${clinic.phones[0]}</a>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div><p className="eyebrow text-accent">Find the centre</p><h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Visit us in Chander Nagar.</h2><p className="mt-4 max-w-lg leading-7 text-muted-foreground">{clinic.address}</p><p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-4 w-4 text-accent" /> Mon–Sat 9:30 AM–1 PM & 4:30–8 PM · Sun 10 AM–1 PM</p><div className="mt-7 flex flex-wrap gap-3"><a href={clinic.mapsDirections} target="_blank" rel="noreferrer" className="btn-base btn-primary"><MapPin className="h-4 w-4" /> Get directions</a><Link to="/contact" className="btn-base btn-outline">Online consultation</Link></div></div>
          <div className="map-frame"><iframe title="Centre location on Google Maps" src={clinic.mapsEmbed} className="h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        </div>
      </section>
    </>
  );
}
