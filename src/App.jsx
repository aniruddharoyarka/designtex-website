import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, animate, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, ArrowDown, Menu, X, Download } from "lucide-react";
import logo from "./img/logo.png";
import hero from "./img/hero.webp";
import machine from "./img/machine.webp";
import yarn from "./img/yarn.webp";
import ladies from "./img/ladies.webp";
import men from "./img/men.webp";
import kids from "./img/kids.webp";
import people from "./img/people.webp";
import exterior from "./img/exterior.webp";
import studio from "./img/studio.webp";
import fDesigntex from "./img/f-designtex.webp";
import fTdesign from "./img/f-tdesign.webp";
import fJl from "./img/f-jl.webp";
import fGolden from "./img/f-golden.webp";
import dtxM1 from "./img/dtx-m1.webp";
import dtxM2 from "./img/dtx-m2.webp";
import td2 from "./img/td-2.webp";
import jl1 from "./img/jl-1.webp";
import gr1 from "./img/gr-1.webp";
import gr2 from "./img/gr-2.webp";
import cAcademy from "./img/clients/academy.png";
import cAmazon from "./img/clients/amazon.png";
import cPrimark from "./img/clients/primark.png";
import cBestseller from "./img/clients/bestseller.png";
import cCostco from "./img/clients/costco.png";
import cGina from "./img/clients/gina.png";
import cCa from "./img/clients/ca.png";
import cKohls from "./img/clients/kohls.png";
import cMatalan from "./img/clients/matalan.png";
import cNewyorker from "./img/clients/newyorker.png";
import cRiver from "./img/clients/rever.png";
import cTesco from "./img/clients/tesco.png";

const ease = [0.16, 1, 0.3, 1];
const SITE = "https://designtexbd.com/wp-content/uploads/2022/02/";

const CLIENTS = [
  ["Amazon", cAmazon], ["Primark", cPrimark], ["C&A", cCa], ["Costco", cCostco], ["Tesco", cTesco], ["Kohl's", cKohls],
  ["Bestseller", cBestseller], ["River Island", cRiver], ["New Yorker", cNewyorker], ["Matalan", cMatalan], ["Gina Tricot", cGina], ["Academy Sports + Outdoors", cAcademy],
];

const COMPANIES = [
  {
    id: "designtex", name: "Designtex Knitwear Ltd.", tag: "Sweaters · Est. production January 2018",
    img: fDesigntex, inside: [dtxM1, dtxM2],
    about: "A 100% export-oriented sweater manufacturer. Construction began in 2015 and production started in January 2018, running the latest Shima Seiki computerised technology with contemporary management processes. We offer the complete chain: yarn sourcing, sample development and full product delivery.",
    capacity: [["Shima Seiki 7–3 multi-gauge", "400 machines", "480,000 pcs/month"], ["Shima Seiki 14–7 multi-gauge", "400 machines", "350,000 pcs/month"]],
    facts: [["830k", "pieces a month"], ["800", "knitting machines"], ["32", "production lines"]],
    sbti: SITE + "SBTi-target-setting-Designtex-Knitwear-Ltd.xlsx",
  },
  {
    id: "tdesign", name: "T-Design Knitwear Ltd.", tag: "Sweaters · Since 2017",
    img: fTdesign, inside: [td2, dtxM2],
    about: "A 100% export-oriented sweater manufacturer using Shima Seiki computerised machines since 2017, combined with innovation and modern management. End-to-end service from yarn sourcing and sampling to delivery.",
    capacity: [["14–12 multi-gauge (285 Shima Seiki + 200 China brand)", "485 machines", "350,000 pcs/month"], ["Shima Seiki 7–3 multi-gauge", "220 machines", "270,000 pcs/month"]],
    facts: [["620k", "pieces a month"], ["705", "knitting machines"], ["30", "production lines"]],
    sbti: SITE + "SBTi-target-setting_T-Design-Knitwear-Ltd.xlsx",
  },
  {
    id: "jl", name: "JL Fashions Ltd.", tag: "Knitwear · Bariachala, 40 km north of Dhaka",
    img: fJl, inside: [jl1, gr2],
    about: "Set on a ten-bigha freehold site on the Dhaka–Mymensingh highway, with a 400,000 sq ft facility. Products range from coarse to fine, acrylic to cashmere, yarn-dyed to piece-dyed, kids to adults. The whole process runs on a single-product flow line, with high-tech European finishing machines for quality and efficiency.",
    capacity: [["Shima Seiki 3.5–7 multi-gauge jacquard", "300+ machines", ""], ["Shima Seiki 7–14 multi-gauge jacquard", "600+ machines", ""]],
    facts: [["800k", "pieces a month"], ["900", "Shima Seiki machines"], ["400k", "sq ft facility"]],
    extra: "JL Fashions meets every social charter requirement of Bangladesh labour law and is rated satisfactory by BGMEA evaluation. We bring young people into the mainstream of the country's economic development, and our first obligation is zero child labour.",
  },
  {
    id: "golden", name: "Golden Refit Garments Ltd.", tag: "Joint venture · Est. 2002",
    img: fGolden, inside: [gr1, gr2],
    about: "Established in 2002 as a joint venture following Bangladesh government rules. A modern, fully equipped factory with continuous access to the latest production processes and technical know-how from world-renowned sources.",
    capacity: [["Shima Seiki 7–3 multi-gauge", "400 machines", "480,000 pcs/month"], ["Shima Seiki 14–7 multi-gauge", "400 machines", "350,000 pcs/month"]],
    facts: [["830k", "pieces a month"], ["800", "knitting machines"], ["32", "production lines"]],
    sbti: SITE + "SBTi-target-setting-Golden-RefitGarmentsLtd.xlsx",
  },
];

function Count({ to, suffix = "", prefix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{prefix}{v.toLocaleString("en-US")}{suffix}</span>;
}

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease, delay }}>
    {children}
  </motion.div>
);

function Label({ children, light }) {
  return <p className={`mb-6 flex items-center gap-3 text-[13px] font-medium ${light ? "text-white/60" : "text-black/50"}`}><span className="h-px w-8 bg-red" />{children}</p>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [["#group", "The group"], ["#companies", "Companies"], ["#capability", "Capability"], ["#responsibility", "Responsibility"], ["#contact", "Contact"]];
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? "bg-white/90 text-black shadow-[0_1px_0_rgba(0,0,0,.08)] backdrop-blur-xl" : "text-white"}`}>
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="Designtex Group home">
          <img src={logo} alt="" className="h-11 w-auto rounded-full bg-white" />
          <span className="font-serif text-xl tracking-tight">Designtex Group</span>
        </a>
        <nav className="hidden items-center gap-9 text-[14px] lg:flex">
          {links.map(([h, t]) => <a key={h} href={h} className="opacity-80 transition hover:opacity-100">{t}</a>)}
        </nav>
        <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-black/10 px-6 pb-8 lg:hidden">
          {links.map(([h, t]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-black/10 py-4 font-serif text-3xl">{t}</a>)}
        </div>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-black text-white">
      <motion.div style={{ y }} className="absolute inset-0">
        <motion.img initial={{ scale: 1.18 }} animate={{ scale: 1.02 }} transition={{ duration: 2.4, ease }}
          src={hero} alt="Model wearing a cobalt chunky knit sweater on the knitting floor" className="h-full w-full object-cover object-[68%_12%]" />
      </motion.div>
      <motion.div initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: 1.3, ease, delay: 0.15 }} style={{ originX: 1 }} className="absolute inset-0 z-10 bg-black" />
      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(0,0,0,.78)_0%,rgba(0,0,0,.35)_50%,rgba(0,0,0,0)_75%)]" />
      <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-6 pb-12 pt-32 md:px-10 md:pb-16">
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease, delay: 0.9 }}
          className="max-w-[16ch] font-serif text-[clamp(42px,5.4vw,84px)] leading-[1.02] tracking-[-0.02em]">
          Knitwear for the world's leading retailers, made in Bangladesh.
        </motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.3 }}
          className="mt-10 grid gap-8 border-t border-white/25 pt-8 md:grid-cols-[1.2fr_2fr] md:items-end">
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-black transition hover:bg-red hover:text-white">Request a sample <ArrowUpRight size={17} /></a>
            <a href="#companies" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-[15px] font-medium transition hover:bg-white/10">Our companies <ArrowDown size={17} /></a>
          </div>
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[["Annual turnover", <Count key="a" to={200} prefix="$" suffix="M" />], ["Workforce", <Count key="b" to={12000} />], ["Knitting machines", <Count key="c" to={3200} suffix="+" />], ["Since", "1997"]].map(([l, v]) => (
              <div key={l}><dd className="font-serif text-[clamp(28px,2.6vw,40px)] leading-none">{v}</dd><dt className="mt-2 text-[13px] text-white/60">{l}</dt></div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

function Clients() {
  const row = [...CLIENTS, ...CLIENTS];
  return (
    <section className="border-b border-black/10 bg-white py-14">
      <p className="mb-8 text-center text-[13px] text-black/50">Trusted by global retailers and brands</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee flex w-max items-center gap-20">
          {row.map(([n, src], i) => (
            <img key={i} src={src} alt={i < CLIENTS.length ? n : ""} aria-hidden={i >= CLIENTS.length} className="h-9 w-auto max-w-[150px] object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 md:h-11" />
          ))}
        </div>
      </div>
    </section>
  );
}

function Group() {
  return (
    <section id="group" className="mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
      <div className="grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Label>The group</Label>
          <Reveal><h2 className="font-serif text-[clamp(34px,3.4vw,52px)] leading-[1.08] tracking-[-0.015em]">From a modest Dhaka trading house to a full-fledged knitwear manufacturer.</h2></Reveal>
        </div>
        <div className="space-y-6 text-[17px] leading-[1.75] text-black/70 lg:col-span-6 lg:col-start-7">
          <Reveal delay={0.1}><p>Designtex started in 1997 as a trading house in Dhaka. The group grew into a notable ready-made garment manufacturer, and with that growth came the trust of our buyers and stakeholders.</p></Reveal>
          <Reveal delay={0.15}><p>Today we run world-class units that comply with international codes of social accountability and ethical business: three sweater factories and one knit unit, with an annual turnover of US$200 million and 12,000 people.</p></Reveal>
        </div>
      </div>
      <div className="mt-20 grid gap-px overflow-hidden rounded-[4px] bg-black/10 md:grid-cols-3">
        {[["Vision", "Safe and responsible production, by adopting new innovations and taking responsibility for the planet."], ["Mission", "Quality products for our clients, with real value for money."], ["Future vision", "Whole-garment knitting. As the world becomes more computerised, digital and sustainable, we believe the future of knitwear is whole-garment production."]].map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.08} className="bg-white p-8 md:p-10">
            <h3 className="font-serif text-2xl">{t}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-black/65">{d}</p>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 grid gap-6 md:h-[560px] md:grid-cols-[1fr_1.4fr]">
        <img src={yarn} alt="Wall of colourful yarn cones" className="aspect-[4/3] h-full w-full rounded-[4px] object-cover md:aspect-auto" loading="lazy" />
        <img src={studio} alt="Knit swatches and sketches in the design studio" className="aspect-[4/3] h-full w-full md:aspect-auto rounded-[4px] object-cover" loading="lazy" />
      </div>
    </section>
  );
}

function CompanyPanel({ c, i }) {
  return (
    <article className="grid w-full flex-none grid-cols-1 overflow-hidden rounded-[4px] bg-[#111] text-white md:h-full md:w-[min(88vw,1240px)] md:grid-cols-[1fr_1.1fr]">
      <div className="relative h-72 md:h-full">
        <img src={c.img} alt={`${c.name} building`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3 py-1.5 text-[12px] backdrop-blur">{i + 1} of 4</span>
      </div>
      <div data-lenis-prevent className="flex min-h-0 flex-col overflow-y-auto p-7 md:p-8 xl:p-10 [@media(max-height:760px)]:md:p-6">
        <p className="text-[13px] text-red">{c.tag}</p>
        <h3 className="mt-2 font-serif text-[clamp(26px,2.2vw,36px)] leading-tight">{c.name}</h3>
        <p className="mt-3 text-[14px] leading-relaxed text-white/70 xl:text-[15px] [@media(max-height:760px)]:line-clamp-3 [@media(max-height:760px)]:text-[13px]">{c.about}</p>
        <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-white/15 py-4 [@media(max-height:760px)]:mt-3 [@media(max-height:760px)]:py-3">
          {c.facts.map(([v, l]) => <div key={l}><dd className="font-serif text-3xl">{v}</dd><dt className="mt-1 text-[12px] text-white/55">{l}</dt></div>)}
        </dl>
        <table className="mt-5 w-full text-left text-[13px]">
          <tbody>
            {c.capacity.map(([m, n, o]) => (
              <tr key={m} className="border-b border-white/10 align-top">
                <td className="py-2.5 pr-3 text-white/80">{m}</td><td className="whitespace-nowrap py-2.5 pr-3 text-white/60">{n}</td><td className="whitespace-nowrap py-2.5 text-right text-white/60">{o}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {c.extra && <p className="[@media(max-height:820px)]:md:hidden mt-5 text-[13px] leading-relaxed text-white/55">{c.extra}</p>}
        <div className="mt-auto flex items-center gap-3 pt-5 [@media(max-height:760px)]:pt-3">
          {c.inside.map((s, k) => <img key={k} src={s} alt={`Inside ${c.name}`} className="[@media(max-height:760px)]:md:hidden h-16 w-24 rounded-[3px] object-cover" loading="lazy" />)}
          {c.sbti && <a href={c.sbti} className="ml-auto inline-flex items-center gap-2 text-[13px] text-white/80 underline-offset-4 hover:underline"><Download size={15} />SBTi targets 2023–2030</a>}
        </div>
      </div>
    </article>
  );
}

function Companies() {
  const ref = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const m = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    m(); window.addEventListener("resize", m); return () => window.removeEventListener("resize", m);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.1, 0.9], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);
  return (
    <section id="companies" ref={ref} className="relative bg-black text-white md:h-[420vh]">
      <div className="md:sticky md:top-20 md:flex md:h-[calc(100svh-5rem)] md:flex-col md:overflow-hidden md:py-6">
        <div className="mx-auto flex w-full max-w-[1440px] flex-none flex-wrap items-end justify-between gap-4 px-6 pt-24 md:px-10 md:pt-0">
          <div><Label light>Our companies</Label><h2 className="font-serif text-[clamp(28px,2.6vw,42px)] leading-tight">Four factories, one standard.</h2></div>
          <div className="hidden h-px w-56 bg-white/20 md:block"><motion.div style={{ width: bar }} className="h-px bg-red" /></div>
        </div>
        <motion.div ref={track} style={{ x }} className="mt-6 flex min-h-0 flex-1 flex-col gap-6 px-6 pb-24 md:w-max md:flex-row md:px-10 md:pb-0 max-md:!transform-none">
          {COMPANIES.map((c, i) => <CompanyPanel key={c.id} c={c} i={i} />)}
        </motion.div>
      </div>
    </section>
  );
}

function Capability() {
  const steps = [
    ["Design", "Personalised collections built around your customers and the global market trend."],
    ["Yarn", "Strong global sourcing from China, Italy, Taiwan and Bangladesh."],
    ["Sampling", "7–10 days on stock yarn. Actual colour: 2 weeks for local yarn, 4 weeks for imported."],
    ["Production", "Multi-gauge Shima Seiki knitting on line systems, for flexibility as fashion changes."],
    ["Delivery", "End-to-end service through to the finished, shipped product."],
  ];
  return (
    <section id="capability" className="bg-white">
      <div className="relative h-[70vh] min-h-[420px] overflow-hidden">
        <img src={machine} alt="Shima Seiki machine knitting a jacquard panel" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-6 pb-12 text-white md:px-10">
          <Label light>Capability</Label>
          <h2 className="max-w-2xl font-serif text-[clamp(32px,3.4vw,52px)] leading-[1.08]">Multi-gauge, computerised and quick to sample.</h2>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-32">
        <ol className="grid gap-10 md:grid-cols-5 md:gap-6">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.07}>
              <li className="border-t border-black pt-5">
                <span className="text-[13px] text-red">Step {i + 1}</span>
                <h3 className="mt-2 font-serif text-2xl">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-black/65">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {[["Ladies' knitwear", ladies], ["Men's knitwear", men], ["Children's knitwear", kids]].map(([t, img], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <a href="#contact" className="group block">
                <div className="overflow-hidden rounded-[4px]"><img src={img} alt={t} className="aspect-[4/5] w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.04]" loading="lazy" /></div>
                <div className="mt-4 flex items-center justify-between"><h3 className="font-serif text-2xl">{t}</h3><ArrowUpRight className="text-black/40 transition group-hover:text-red" /></div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Responsibility() {
  const benefits = [
    "Bangladesh Labour Law 2006 and Labour Rules 2015, as per gazette notification",
    "Medical centre with full-time doctors and nurses",
    "Baby and childcare with full-time supervision",
    "Purified drinking water to WHO standards",
    "Strict no child labour policy",
    "Equal job opportunities and a good workplace",
    "Full canteen and personal lockers for everyone",
  ];
  const [tab, setTab] = useState(0);
  const tabs = ["People", "Compliance", "Sustainability"];
  return (
    <section id="responsibility" className="bg-[#f5f5f3]">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-6 py-28 md:px-10 md:py-36 lg:grid-cols-2">
        <div>
          <Label>Responsibility</Label>
          <h2 className="font-serif text-[clamp(32px,3.2vw,50px)] leading-[1.08]">A safe, fair workplace is the first thing we make.</h2>
          <div className="mt-10 flex gap-2" role="tablist">
            {tabs.map((t, i) => (
              <button key={t} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
                className={`min-h-[44px] rounded-full px-5 text-[14px] transition ${tab === i ? "bg-black text-white" : "border border-black/20 hover:border-black"}`}>{t}</button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }} className="mt-8">
              {tab === 0 && <ul className="divide-y divide-black/10 border-y border-black/10">{benefits.map((b) => <li key={b} className="flex gap-4 py-3.5 text-[15px]"><span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-red" />{b}</li>)}</ul>}
              {tab === 1 && (
                <div>
                  <p className="text-[15px] leading-relaxed text-black/70">A safe and friendly working environment is a high priority. To meet our customers' requirements and international standards, every compliance code is implemented in our factories.</p>
                  <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-black/10 sm:grid-cols-4">
                    {["ACCORD", "SEDEX", "BSCI", "GOTS", "GRS", "OEKO-TEX", "WRAP"].map((n, i) => (
                      <div key={n} className="bg-white p-5"><div className="font-serif text-xl">{n}</div><div className={`mt-1 text-[12px] ${i < 5 ? "text-black/50" : "text-red"}`}>{i < 5 ? "Approved" : "In process"}</div></div>
                    ))}
                  </div>
                </div>
              )}
              {tab === 2 && (
                <div>
                  <p className="text-[15px] leading-relaxed text-black/70">Designtex Knitwear, T-Design Knitwear and Golden Refit Garments have each set a seven-year greenhouse-gas reduction target for 2023–2030, complying with SBTi requirements. Documents are disclosed for review and updated as we improve.</p>
                  <ul className="mt-6 divide-y divide-black/10 border-y border-black/10">
                    {COMPANIES.filter((c) => c.sbti).map((c) => (
                      <li key={c.id}><a href={c.sbti} className="flex items-center justify-between py-4 text-[15px] hover:text-red">{c.name}<span className="inline-flex items-center gap-2 text-[13px] text-black/50"><Download size={15} />Target sheet</span></a></li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="grid grid-rows-[1.4fr_1fr] gap-6">
          <img src={people} alt="Team members working on the factory floor" className="h-full min-h-[280px] w-full rounded-[4px] object-cover" loading="lazy" />
          <img src={exterior} alt="Factory building with solar panels" className="h-full min-h-[200px] w-full rounded-[4px] object-cover" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const f = "w-full border-0 border-b border-white/25 bg-transparent px-0 py-3 text-base text-white placeholder-white/35 outline-none transition focus:border-white";
  return (
    <section id="contact" className="bg-black text-white">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-6 py-28 md:px-10 md:py-36 lg:grid-cols-2">
        <div>
          <Label light>Contact</Label>
          <h2 className="font-serif text-[clamp(36px,4vw,64px)] leading-[1.05]">Let's talk about your next season.</h2>
          <dl className="mt-12 grid gap-8 text-[15px] sm:grid-cols-2">
            <div><dt className="text-white/50">Head office</dt><dd className="mt-2 leading-relaxed">North Tower, 11th Floor<br />Uttara, Dhaka 1230, Bangladesh</dd></div>
            <div><dt className="text-white/50">Phone</dt><dd className="mt-2 leading-relaxed"><a href="tel:+88028933359">+880 2 8933359</a><br /><a href="tel:+8801711523665">+880 1711 523665</a></dd></div>
            <div><dt className="text-white/50">Email</dt><dd className="mt-2 leading-relaxed"><a href="mailto:rafiq@designtexbd.com">rafiq@designtexbd.com</a><br /><a href="mailto:milan@designtexbd.com">milan@designtexbd.com</a></dd></div>
          </dl>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="grid content-start gap-6">
          {sent ? (
            <div className="border-t border-white/25 pt-8"><h3 className="font-serif text-3xl">Thank you.</h3><p className="mt-3 text-white/65">This preview doesn't send email yet. Please write to rafiq@designtexbd.com with your brief.</p></div>
          ) : (<>
            <div className="grid gap-6 sm:grid-cols-2">
              <input required className={f} placeholder="Name" autoComplete="name" aria-label="Name" />
              <input className={f} placeholder="Company" autoComplete="organization" aria-label="Company" />
            </div>
            <input required type="email" className={f} placeholder="Work email" autoComplete="email" aria-label="Work email" />
            <textarea rows={4} className={f} placeholder="Tell us about the styles, gauge and quantities" aria-label="Brief" />
            <button className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-white px-7 py-4 text-[15px] font-medium text-black transition hover:bg-red hover:text-white">Send enquiry <ArrowUpRight size={17} /></button>
          </>)}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto max-w-[1440px] border-t border-white/15 px-6 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="flex items-start gap-4">
            <img src={logo} alt="Designtex Group" className="h-16 w-auto rounded-full bg-white" />
            <p className="max-w-xs text-[14px] leading-relaxed text-white/55">Sustainable, export-oriented knitwear from Bangladesh since 1997.</p>
          </div>
          <div><h4 className="text-[13px] text-white/45">Companies</h4>{COMPANIES.map((c) => <p key={c.id} className="mt-3 text-[14px] text-white/80">{c.name}</p>)}</div>
          <div><h4 className="text-[13px] text-white/45">Production</h4>{["Ladies' knitwear", "Men's knitwear", "Children's knitwear"].map((t) => <p key={t} className="mt-3 text-[14px] text-white/80">{t}</p>)}</div>
          <div><h4 className="text-[13px] text-white/45">Follow</h4><a href="https://www.facebook.com/groups/1172828102733369" className="mt-3 block text-[14px] text-white/80 hover:text-white">Facebook</a></div>
        </div>
        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6 text-[13px] text-white/45">
          <span>© 2026 Designtex Group. All rights reserved.</span><a href="#top" className="hover:text-white">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09 });
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Clients />
        <Group />
        <Companies />
        <Capability />
        <Responsibility />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
