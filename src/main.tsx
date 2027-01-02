import React, { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Menu,
  X,
  Instagram,
  Download,
  Plus,
  MessageCircle,
} from "lucide-react";
import { work, categories, services } from "./work";
import "./style.css";
const base = import.meta.env.BASE_URL,
  wa = "https://wa.me/919235025787",
  ig = "https://www.instagram.com/glowup_with_sushmita/",
  email = "jaikisaru0208@gmail.com";
function Photo({
  id,
  alt,
  hero = false,
  large = false,
}: {
  id: number;
  alt: string;
  hero?: boolean;
  large?: boolean;
}) {
  const url = base + "photos/" + id + "-";
  return (
    <img
      src={url + "1080.webp"}
      srcSet={
        url +
        "480.webp 480w, " +
        url +
        "1080.webp " +
        ([3, 6, 8, 2].includes(id)
          ? 1080
          : [7, 11].includes(id)
            ? 959
            : [13, 14, 15, 18, 24].includes(id)
              ? 960
              : id === 52
                ? 900
                : id === 57
                  ? 642
                  : 720) +
        "w"
      }
      sizes={
        large
          ? "100vw"
          : hero
            ? "(max-width:760px) 100vw, 54vw"
            : "(max-width:760px) 50vw, 32vw"
      }
      alt={alt}
      loading={hero || large ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
    />
  );
}
function Gallery() {
  const [filter, set] = useState(0),
    [index, show] = useState(0),
    [expanded, expand] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null),
    swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const list = work.filter((x) => !filter || x[1] === filter);
  const move = (n: number) => show((i) => (i + n + list.length) % list.length);
  const current = list[index] || list[0];
  return (
    <section id="portfolio">
      <div className="center">
        <small>Selected work</small>
        <h2>The portfolio</h2>
      </div>
      <div className="filters flex flex-wrap justify-center">
        {categories.map((c, i) => (
          <button
            key={c}
            aria-pressed={i === filter}
            onClick={() => {
              set(i);
              show(0);
              expand(false);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
        {list
          .slice(0, filter || expanded ? list.length : 6)
          .map(([id, c, alt], i) => (
            <button
              key={id}
              className="tile"
              onClick={() => {
                show(i);
                dialog.current?.showModal();
              }}
            >
              <Photo id={id} alt={alt} />
              <span>
                {categories[c]} <Plus size={18} />
              </span>
            </button>
          ))}
      </div>
      {!filter && (
        <button
          className="outlineBtn more"
          onClick={() => {
            if (expanded)
              document.querySelector("#portfolio")?.scrollIntoView();
            expand(!expanded);
          }}
        >
          {expanded ? "Show less" : "View full collection"}{" "}
          <ArrowRight size={17} />
        </button>
      )}
      <dialog
        aria-label="Portfolio viewer"
        ref={dialog}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onTouchStart={(e) => {
          const touch = e.touches.length === 1 ? e.touches[0] : undefined;
          swipeStart.current = touch
            ? { id: touch.identifier, x: touch.clientX, y: touch.clientY }
            : null;
        }}
        onTouchCancel={() => {
          swipeStart.current = null;
        }}
        onTouchEnd={(e) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          if (!start || e.touches.length) return;

          const touch = Array.from(e.changedTouches).find(
            (touch) => touch.identifier === start.id,
          );
          if (!touch) return;

          const dx = start.x - touch.clientX;
          const dy = start.y - touch.clientY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy))
            move(Math.sign(dx));
        }}
      >
        <button
          className="close"
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <button aria-label="Previous image" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <figure>
          <Photo id={current[0]} alt={current[2]} large />
          <figcaption aria-live="polite">
            {current[2]} · {index + 1} / {list.length}
          </figcaption>
        </figure>
        <button aria-label="Next image" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </dialog>
    </section>
  );
}
function Enquiry() {
  const [link, save] = useState("");
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Kolkata",
  }).format(new Date());
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = new FormData(e.currentTarget);
    const message = [
      "Hi Sushmita, could you check your availability?",
      ...Array.from(values, ([k, v]) => (v ? k + ": " + v : "")).filter(
        Boolean,
      ),
    ].join("\n");
    const href = wa + "?text=" + encodeURIComponent(message);
    save(href);
    window.open(href, "_blank", "noopener,noreferrer");
  }
  return (
    <section id="contact" className="split">
      <div>
        <small>Contact & enquiries</small>
        <h2>
          Tell me about
          <br />
          <i>your occasion.</i>
        </h2>
        <p>Siddharth Nagar, Uttar Pradesh, India</p>
        <div className="details">
          <a href="tel:+919235025787">+91 92350 25787</a>
          <a href={"mailto:" + email}>{email}</a>
          <a href={ig}>
            <Instagram size={17} /> @glowup_with_sushmita
          </a>
          <a href={wa}>
            Chat on WhatsApp <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <form
        onSubmit={submit}
        onChange={() => save("")}
        className="grid gap-5 sm:grid-cols-2"
      >
        <label>
          Your name
          <input
            required
            name="Name"
            autoComplete="name"
            pattern=".*\S.*"
            maxLength={70}
          />
        </label>
        <label>
          Phone number
          <input
            required
            type="tel"
            name="Phone"
            autoComplete="tel"
            pattern="(?:[+ ]?[0-9] ?){7,15}"
            title="Enter 7 to 15 digits, with optional spaces and country code"
          />
        </label>
        <label>
          Service
          <select name="Service" required defaultValue="">
            <option disabled value="">
              Select a service
            </option>
            {[
              "Bridal makeup",
              "Party & occasion makeup",
              "Creative makeup",
              "Hair care & styling",
              "Nail art",
              "Facial treatments",
              "Mehendi",
              "Dress designing",
              "Multiple services",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          Event date
          <input required type="date" min={today} name="Date" />
        </label>
        <label className="full">
          Event location
          <input name="Location" required pattern=".*\S.*" maxLength={120} />
        </label>
        <label className="full">
          Additional requirements (optional)
          <textarea rows={2} maxLength={500} name="Details" />
        </label>
        <div className="full">
          <button className="solid">
            <MessageCircle size={17} />
            Continue to WhatsApp
          </button>
          <p>
            Review and send your message in WhatsApp. Sushmita will confirm
            availability separately.
          </p>
          {link && (
            <a className="underline" href={link}>
              Reopen your WhatsApp draft
            </a>
          )}
        </div>
      </form>
    </section>
  );
}
function App() {
  const [open, toggle] = useState(false),
    [slide, setSlide] = useState(0);
  const slides = [work[0], work[3], work[6]],
    [id, , alt] = slides[slide];
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <>
      <header>
        <a href="#home" className="logo" onClick={() => toggle(false)}>
          GLAM STUDIO<em>by Sushmita</em>
        </a>
        <nav className={open ? "active" : ""} id="links">
          {["Home", "Portfolio", "Services", "About", "Contact"].map((s) => (
            <a
              onClick={() => toggle(false)}
              key={s}
              href={"#" + s.toLowerCase()}
            >
              {s}
            </a>
          ))}
        </nav>
        <a className="solid" href="#contact" onClick={() => toggle(false)}>
          Enquire now <ArrowUpRight size={16} />
        </a>
        <button
          className="hamb"
          aria-label="Toggle navigation"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <div id="home">
          <div className="intro">
            <small>Glam Studio by Sushmita</small>
            <h1>
              Sushmita
              <br />
              <i>Chaudhary</i>
            </h1>
            <div className="role">
              Makeup Artist, Hairstylist &amp; Nail Artist
            </div>
            <p>
              From a softly lined eye to the last pin in a bridal bun, I create
              looks around your features, your outfit and your occasion.
            </p>
            <div className="actions flex flex-wrap">
              <a className="solid" href="#portfolio">
                Explore portfolio <ArrowRight size={17} />
              </a>
              <a className="outlineBtn" href="#contact">
                Enquire now
              </a>
            </div>
          </div>
          <div className="hero">
            <Photo key={id} id={id} alt={alt} hero />
            <div className="controls">
              <button
                aria-label="Previous bridal portrait"
                onClick={() => setSlide((slide + 2) % 3)}
              >
                <ArrowLeft size={18} />
              </button>
              <span aria-live="polite">0{slide + 1} / 03</span>
              <button
                aria-label="Next bridal portrait"
                onClick={() => setSlide((slide + 1) % 3)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
        <Gallery />
        <section id="services">
          <small>Services</small>
          <h2>
            Where Artistry Meets <i>Elegance.</i>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map(([title, desc]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{desc}</p>
                <a href="#contact">
                  Enquire <ArrowUpRight size={15} />
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="split">
          <Photo
            id={2}
            alt="Artist and model sharing a moment after a bridal styling session"
          />
          <div>
            <small>About the artist</small>
            <h2>Sushmita Chaudhary</h2>
            <p>
              My approach starts with a conversation about what feels like you.
              Years spent designing clothes taught me to notice how colour and
              texture work together. Teaching taught me to listen and explain
              each step.
            </p>
            <dl>
              {[
                [
                  "June 2025 – Present",
                  "Professional Beauty Certificate Programme, Bindoo Banjade Beauty Studio & Academy (ongoing)",
                ],
                ["9 years in tailoring & dress design", "Diploma in Tailoring"],
                [
                  "3 years in teaching",
                  "Midas English School, Siddharth Nagar",
                ],
                [
                  "Siddharth University",
                  "Master of Arts (2024) · Bachelor of Science (2020)",
                ],
              ].map(([a, b]) => (
                <div key={a}>
                  <dt>{a}</dt>
                  <dd>{b}</dd>
                </div>
              ))}
            </dl>
            <a
              className="outlineBtn"
              href={base + "Sushmita_Chaudhary_Professional_Resume.pdf"}
              download
            >
              Download résumé <Download size={16} />
            </a>
          </div>
        </section>
        <Enquiry />
      </main>
      <footer>
        © Glam Studio by Sushmita <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
