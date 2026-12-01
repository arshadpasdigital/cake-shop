import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";
import { orderMessage, site, whatsappOrderLink } from "@/lib/site";

const cakes = [
  {
    src: "/Cute Bear Birthday Cake Close-Up.png",
    alt: "A bear-shaped cake made for a birthday celebration",
    name: "A little bear birthday",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.37 PM.jpeg",
    alt: "A pastel celebration cake decorated with colorful details",
    name: "Pastel party cake",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.38 PM (1).jpeg",
    alt: "A pink anniversary cake decorated with roses and a couple topper",
    name: "Together, forever",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.38 PM.jpeg",
    alt: "A yellow haldi celebration cake",
    name: "A haldi celebration",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.39 PM (1).jpeg",
    alt: "A pink butterfly cake made for a birthday celebration",
    name: "A butterfly birthday",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.39 PM.jpeg",
    alt: "A white celebration cake topped with a red rose",
    name: "A rose for their day",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.41 PM.jpeg",
    alt: "A lavender cake decorated with fondant butterflies",
    name: "A little lavender magic",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.42 PM (1).jpeg",
    alt: "A celebration display decorated with red rose petals",
    name: "A rose-filled celebration",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.42 PM.jpeg",
    alt: "A blue celebration cake decorated with colorful details",
    name: "Blue, with a little sparkle",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.43 PM (1).jpeg",
    alt: "A mint cake topped with dark heart decorations",
    name: "A little mint and love",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.43 PM.jpeg",
    alt: "A blue character cake made for a birthday",
    name: "Made for their favorite things",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.46 PM (1).jpeg",
    alt: "A white cake decorated with chocolate and cream",
    name: "A chocolate celebration",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.46 PM.jpeg",
    alt: "A chocolate cake topped with chocolate decorations",
    name: "Chocolate, made to share",
  },
  {
    src: "/Cozy Birthday Cake Celebration.png",
    alt: "A white birthday cake decorated with red roses and gold details",
    name: "A birthday wrapped in roses",
  },
  {
    src: "/Handheld Blue Anniversary Cake Doodles.png",
    alt: "A blue anniversary cake with a rose and gold anniversary topper",
    name: "Together, always",
  },
  {
    src: "/Sweet Surprises and Little Joys.png",
    alt: "A collage of chocolate treats and celebration gifts from Junaira Bakes",
    name: "Sweet surprises and little joys",
  },
  {
    src: "/WhatsApp Image 2026-11-27 at 7.59.44 PM.jpeg",
    alt: "A white celebration cake decorated with red roses and gold details",
    name: "A cake dressed for the occasion",
  },
];

const orderLink = whatsappOrderLink(orderMessage());

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand-lockup" href="#top" aria-label={`${site.name} home`}>
          <Image
            src="/WhatsApp Image 2026-11-27 at 7.59.38 PM (1).jpeg"
            alt="Pink anniversary cake by Junaira Bakes"
            width={900}
            height={1600}
            priority
          />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#cakes">The cakes</a>
          <a href="#how-to-order">How to order</a>
        </nav>
        <a className="button button--small button--dark header-order" href={orderLink} target="_blank" rel="noreferrer">
          Order on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> Sweet surprises, made in Bihar</p>
          <h1>A little cake.<br /><em>A lot of joy.</em></h1>
          <p className="hero-description">
            Designer drip cakes for birthdays, weddings, and the lovely little
            reasons worth celebrating.
          </p>
          <div className="hero-actions">
            <a className="button button--dark" href={orderLink} target="_blank" rel="noreferrer">
              Let&apos;s plan your cake <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#cakes">See the little joys <ArrowDown size={15} aria-hidden="true" /></a>
          </div>
          <div className="hero-location"><MapPin size={16} aria-hidden="true" /><span>Made with love in {site.shortLocation}</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-photo-wrap">
            <Image
              className="hero-photo"
              src="/WhatsApp Image 2026-11-27 at 7.59.44 PM.jpeg"
              alt="A finished white celebration cake with red roses and gold details"
              fill
              priority
              sizes="(max-width: 760px) 88vw, 48vw"
            />
          </div>
          <div className="hero-note"><span>For the moments</span><span>you want to make yours.</span></div>
          <div className="hero-sticker" aria-hidden="true">made<br />to make<br /><i>you smile</i></div>
        </div>
        <div className="hero-bottom-rule" aria-hidden="true"><span>01</span><span>BAKED FOR YOUR MOMENTS</span><span>✳</span></div>
      </section>

      <section className="special-section" aria-labelledby="special-title">
        <div className="special-image">
          <Image
            src="/Nut-Topped Chocolate Box Treats.png"
            alt="A box of chocolate treats topped with nuts and chocolate pieces"
            fill
            sizes="(max-width: 760px) 100vw, 42vw"
          />
        </div>
        <div className="special-copy">
          <p className="eyebrow eyebrow--rose"><span className="eyebrow-dot" /> {site.offer.eyebrow}</p>
          <h2 id="special-title">{site.offer.name}<br /><em>for your kind of day.</em></h2>
          <p>{site.offer.description} Tell us what you&apos;re celebrating and we&apos;ll start dreaming up the details together.</p>
          <div className="occasion-list" aria-label="Occasions">
            {site.offer.occasions.map((occasion, index) => (
              <span key={occasion}><b>0{index + 1}</b>{occasion}</span>
            ))}
          </div>
          <a className="button button--rose" href={whatsappOrderLink(orderMessage())} target="_blank" rel="noreferrer">
            Ask about your design <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="gallery-section" id="cakes" aria-labelledby="gallery-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow eyebrow--rose">A little look at the joy</p>
            <h2 id="gallery-title">Made for <em>their</em> moment.</h2>
          </div>
          <p>Every celebration has its own little story. Here are a few cakes that got to be part of one.</p>
        </div>
        <div className="gallery-grid">
          {cakes.map((cake, index) => (
            <figure className="gallery-card" key={cake.src}>
              <div className="gallery-photo">
                <Image src={cake.src} alt={cake.alt} fill sizes="(max-width: 760px) 80vw, (max-width: 1100px) 40vw, 25vw" />
              </div>
              <figcaption><span>0{index + 1}</span>{cake.name}</figcaption>
            </figure>
          ))}
        </div>
        <a className="gallery-order-link" href={whatsappOrderLink(orderMessage("a cake like one I saw on your website"))} target="_blank" rel="noreferrer">
          Have one in mind? Tell us about it <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </section>

      <section className="order-section" id="how-to-order" aria-labelledby="order-title">
        <div className="order-intro">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> It starts with a hello</p>
          <h2 id="order-title">Your celebration,<br /><em>your little details.</em></h2>
          <p>Share the moment you&apos;re celebrating and we&apos;ll chat about a cake that feels just right.</p>
          <a className="button button--cream" href={orderLink} target="_blank" rel="noreferrer">
            Start a WhatsApp order <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <ol className="order-steps">
          <li><span>01</span><div><h3>Tell us the occasion</h3><p>A birthday, wedding, or surprise. Share your date and the idea in your head.</p></div></li>
          <li><span>02</span><div><h3>Let&apos;s dream up the details</h3><p>We&apos;ll talk through the design and what will make it feel like yours.</p></div></li>
          <li><span>03</span><div><h3>Make a little joy happen</h3><p>Once the details are settled, your cake is one step closer to the celebration.</p></div></li>
        </ol>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="closing-mark" aria-hidden="true">✳</div>
        <p className="eyebrow eyebrow--rose">Sweet surprises and little joys</p>
        <h2 id="closing-title">Let&apos;s make something<br /><em>worth remembering.</em></h2>
        <a className="button button--dark" href={orderLink} target="_blank" rel="noreferrer">
          Tell us what you&apos;re celebrating <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        <p className="closing-location"><MapPin size={15} aria-hidden="true" /> {site.location}</p>
      </section>

      <footer className="site-footer">
        <span>© 2026 {site.name}</span>
        <span>{site.tagline}</span>
        <a href={`mailto:${site.supportEmail}`}><Mail size={14} aria-hidden="true" /> {site.supportEmail}</a>
        <a href={orderLink} target="_blank" rel="noreferrer">Say hello on WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
      </footer>
    </main>
  );
}
