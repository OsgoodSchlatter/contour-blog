import { useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { ArrowUpRight, Instagram, MailMinus, Menu, X, Youtube } from "lucide-react";
import { dates, galleryImages, products } from "./data";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <Link to="/" className="logo" onClick={close}>CONTOUR <img className="img-header" src={'images/logo_contour.svg'} /></Link>
      

      <nav className={`nav ${open ? "nav-open" : ""}`}>
        <NavLink to="/" end onClick={close}>Home</NavLink>
        <NavLink to="/shop" onClick={close}>Shop</NavLink>
        <NavLink to="/gallery" onClick={close}>Gallery</NavLink>
        <NavLink to="/dates" onClick={close}>Dates</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
      </nav>

      <button className="menu-button" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>

      {location.pathname !== "/" && (
        <Link className="header-cta" to="/dates">SEE US LIVE <ArrowUpRight size={15} /></Link>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <p>Independent music from France.</p>
        <div className="footer-logo">CONTOUR</div>
      </div>
      <div className="socials">
        <a href="https://instagram.com/contour__music" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
        <a href="https://www.youtube.com/@CONTOUR-music" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Contour. All rights reserved.</p>
    </footer>
  );
}

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="font">CONTOUR</div>
          <p className="hero-subtitle">Le groupe préféré de ton groupe préféré</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/dates">Upcoming dates <ArrowUpRight size={17} /></Link>
            <Link className="button button-outline" to="/shop">Enter the shop</Link>
          </div>
        </div>
        <div className="scroll-hint">SCROLL ↓</div>
      </section>

      <section className="home-strip">
        <div>
          <p className="eyebrow">NEXT SHOW</p>
          <h2>{dates[0].city} — {dates[0].venue}</h2>
        </div>
        <Link className="text-link" to="/dates">All dates <ArrowUpRight size={17} /></Link>
      </section>
    </main>
  );
}

function PageIntro({ kicker, title, text }: { kicker: string; title: string; text?: string }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{kicker}</p>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}
async function buyProduct(priceId: string) {
  const response = await fetch("/.netlify/functions/create-checkout-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ priceId }),
  });

  console.log(response);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Checkout failed");
  }

  window.location.href = data.url;
}



function Shop() {
  return (
    <main>
      <PageIntro kicker="MERCH" title="The Shop" text="Wear the band. Support the music." />
      <section className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <div>
                <h2>{product.name}</h2>
                <p>{product.description}</p>
              </div>
              <div className="product-bottom">
                <strong>{product.price}</strong>
                
                <a
                    className="button button-dark"
                    href={product.buyUrl}
                  >
                    Buy <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="shop-note">
        <span>SHOP</span>
        {/* <p>The checkout buttons are ready for Stripe Payment Links. Replace the URLs in <code>src/data.ts</code> with your existing Stripe links.</p> */}
      </section>
    </main>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <main>
      <PageIntro kicker="IMAGES" title="Gallery" text="Pour vous donner un peu envie....." />
      <section className="gallery-grid">
        {galleryImages.map((image, index) => (
          <button className={`gallery-item gallery-${index + 1}`} key={image.src} onClick={() => setSelected(index)}>
            <img src={image.src} alt={image.alt} />
          </button>
        ))}
      </section>

      {selected !== null && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button className="lightbox-close" aria-label="Close">×</button>
          <img src={galleryImages[selected].src} alt={galleryImages[selected].alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  );
}

function formatDate(date:string) {
  return new Date(date).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function toDateString(date:any) {
  const d = new Date(date);

  return d.toISOString().split("T")[0];
}

function Dates() {
  const today = new Date();
  const todayFormat = toDateString(today);
  
  return (
    <main>
      <PageIntro kicker="LIVE" title="Upcoming Dates" text="Come make some noise with us." />
      <section className="dates-list">
        {dates.filter((e) =>  e.date >= todayFormat).map((show) => (
          <article className="date-row" key={`${show.date}-${show.city}`}>
            <div className="date-date">{formatDate(show.date)}</div>
            <div className="date-place">
              <strong>{show.city}, {show.country}</strong>
              <span>{show.venue}</span>
            </div>
            {show.ticketUrl && (
              <a className="date-ticket" href={show.ticketUrl} target="_blank" rel="noreferrer">
                Tickets <ArrowUpRight size={17} />
              </a>
            )}
          </article>
        ))}
      </section>
      <PageIntro kicker="LIVE" title="Past dates" text="Vous y étiez j'espère  ?" />
      <section className="dates-list">
        {dates.filter((e) => e.date < todayFormat).map((show) => (
          <article className="date-row" key={`${show.date}-${show.city}`}>
            <div className="date-date">{show.date}</div>
            <div className="date-place">
              <strong>{show.city}, {show.country}</strong>
              <span>{show.venue}</span>
            </div>
            {show.ticketUrl && (
              <Link className="text-link" to="/gallery">Photos <ArrowUpRight size={17} /></Link>
              // <a className="date-ticket" href={show.ticketUrl} target="_blank" rel="noreferrer">
              //   Photo <ArrowUpRight size={17} />
              // </a>
            )}
          </article>
        ))}
      </section>
      <div className="booking-banner">
        <p className="eyebrow">BOOKING / PRESS</p>
        <h2>Want to put Contour on your bill?</h2>
        <a className="button button-light" href="mailto:contact@contour-band.com">Get in touch <ArrowUpRight size={16} /></a>
      </div>
    </main>
  );
}

function Success() {return(<main><PageIntro kicker="Payment confirmed." title="SUCCESS" text="Thanks for shoping with us!" /> </main>)}

function Cancel() {return(<main><PageIntro kicker="" title="Please, try again" text="Payment unconfirmed." /> </main>)}

function Contact() {
  return (
    <main>
      <PageIntro kicker="CONTACT" title="Let's talk." text="Bookings, press, collaborations or just saying hello." />
      <section className="contact-layout">
        <div className="contact-card">
          <span>GENERAL</span>
          <a href="mailto:contourkillerparty@gmail.com">contourkillerparty@gmail.com</a>
        </div>
        <div className="contact-card">
          <span>BOOKING</span>
          <a href="mailto:contourkillerparty@gmail.com">contourkillerparty@gmail.com</a>
        </div>
        <div className="contact-card">
          <span>INSTAGRAM</span>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">@contour__music</a>
        </div>
        <div className="contact-card">
          <span>PRESS KIT</span>
          <a href="#" onClick={(e) => e.preventDefault()}>Download EPK <ArrowUpRight size={16} /></a>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/dates" element={<Dates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/success" element={<Success />} />
        <Route path="/cancel" element={<Cancel />} />
      </Routes>
      <Footer />
    </>
  );
}