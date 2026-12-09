import { Link } from "react-router-dom";
import { Img } from "@/components/common";
import { useDocumentTitle } from "@/hooks";
import { SECTIONS } from "@/data/howToEnjoy";
import "@/styles/enjoy.css";

const BOTTLES = [
  { src: "/images/products/turmeric.webp", alt: "Southern Rose Ginger Plus with Turmeric, 350ml", h: 360 },
  { src: "/images/products/honey.webp", alt: "Southern Rose Ginger Plus Honey Lemon, 350ml", h: 380 },
  { src: "/images/products/guarana.webp", alt: "Southern Rose Ginger Plus with Guarana, 350ml", h: 360 },
];

export default function HowToEnjoyPage() {
  useDocumentTitle("How to Enjoy Ginger Plus");
  return (
    <div className="enjoy">
      <header className="container enjoy-hero">
        <div className="enjoy-hero-copy">
          <p className="enjoy-eyebrow">Southern Rose &nbsp;·&nbsp; Ginger Plus</p>
          <h1>How to enjoy<br />Ginger Plus</h1>
          <p className="enjoy-tag">Bold Ginger. Honey Sweet.<br />However You Like It.</p>
          <p className="enjoy-lead">Southern Rose Ginger Plus is delicious straight from the bottle, but it is also a versatile companion for warm drinks, iced fizz and everyday rituals. Here are all the ways to enjoy it, including a simple cocoa twist you can add at home.</p>
          <div className="d-flex gap-2 flex-wrap mt-4">
            <Link to="/shop" className="btn btn-primary btn-pill px-4">Shop Ginger Plus</Link>
            <Link to="/recipes" className="btn btn-outline-secondary btn-pill px-4">More recipes</Link>
          </div>
        </div>
        <div className="enjoy-hero-art" aria-hidden={false}>
          <span className="enjoy-disc" />
          <div className="enjoy-bottles">{BOTTLES.map((b, i) => <Img key={b.src} src={b.src} alt={b.alt} style={{ height: b.h }} loading={i === 1 ? "eager" : "lazy"} decoding="async" />)}</div>
        </div>
      </header>

      <div className="container pb-5">
        {SECTIONS.map((s) => (
          <section key={s.n} className="enjoy-sec" id={`way-${s.n}`}>
            <div className="enjoy-head">
              <div className="enjoy-num">{s.n}</div>
              <h2>{s.title}</h2>
              {s.note && <p className="enjoy-note">{s.note}</p>}
            </div>
            <div className="enjoy-body">
              {s.intro && <p className="enjoy-intro">{s.intro}</p>}
              {s.items.map((it) => (
                <div key={it.name}>
                  <h3>{it.name}{it.tag && <span> · {it.tag}</span>}</h3>
                  <ul>{it.steps.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        ))}
        <div className="cta-band text-center mt-4">
          <h3 className="display-font">Ready to try it?</h3>
          <p className="mb-3">Order online or talk to us about wholesale for your café, store or event.</p>
          <div className="d-flex gap-2 justify-content-center flex-wrap">
            <Link to="/shop" className="btn btn-lg btn-pill px-4 btn-dark">Shop Our Drinks</Link>
            <Link to="/wholesale" className="btn btn-lg btn-pill px-4 btn-outline-dark">Wholesale Enquiry</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
