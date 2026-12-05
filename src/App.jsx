import { useState } from "react";
import { ArrowDown, ArrowUpRight, Instagram, Leaf, MapPin, Phone } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import StoryScroll from "./components/StoryScroll.jsx";
import ProductCard from "./components/ProductCard.jsx";
import OrderModal from "./components/OrderModal.jsx";
import { products } from "./data/products.js";

export default function App() {
  const [orderOpen, setOrderOpen] = useState(false);
  const [initialProduct, setInitialProduct] = useState(null);

  const openOrder = (product = null) => {
    setInitialProduct(product);
    setOrderOpen(true);
  };

  return (
    <>
      <Navbar onOrder={() => openOrder()} />
      <main>
        <section className="hero-section" id="bosh-sahifa">
          <div className="hero-copy">
            <div className="hero-tag"><span /> FARG‘ONA VODIYSIDAN, MEHR BILAN</div>
            <h1>Tabiatning<br />eng <em>sariq</em><br />hikoyasi.</h1>
            <p>Daraxtda pishgan limondan, dasturxoningizdagi tabiiy lazzatgacha.</p>
            <a className="button button-dark hero-cta" href="#hikoya">Hikoyani boshlash <ArrowDown size={16} /></a>
            <div className="hero-footnote"><span>01 / 04</span> Pastga scroll qiling</div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-sun" />
            <svg className="hero-lemon" viewBox="0 0 410 280" role="img" aria-label="Yorqin sariq limon va yashil barg">
              <defs>
                <linearGradient id="heroLemon" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#ffe766" />
                  <stop offset=".55" stopColor="#f4c51d" />
                  <stop offset="1" stopColor="#e5a80c" />
                </linearGradient>
                <filter id="heroShadow" x="-30%" y="-30%" width="160%" height="180%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="12" />
                  <feOffset dy="14" />
                  <feComponentTransfer><feFuncA type="linear" slope=".18" /></feComponentTransfer>
                  <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <g filter="url(#heroShadow)" transform="rotate(-17 205 150)">
                <path d="M91 141C118 68 277 42 326 122C375 202 255 245 177 232C97 220 65 204 91 141Z" fill="url(#heroLemon)" />
                <path d="M94 139C143 89 245 73 306 113" fill="none" stroke="#fff3a3" strokeWidth="8" strokeLinecap="round" opacity=".65" />
                <path d="M92 137L70 127L82 155M325 121L346 111L337 137" fill="#e5a80c" />
              </g>
              <path d="M268 91C298 36 348 33 368 49C353 87 313 103 268 91Z" fill="#356a3c" />
              <path d="M275 88Q324 68 358 49" stroke="#87a15d" strokeWidth="3" fill="none" />
              <path d="M263 94Q243 47 262 21Q291 51 272 92" fill="#547d41" />
            </svg>
            <div className="hero-sticker"><Leaf size={15} /><span>100%<br />tabiiy</span></div>
            <span className="hero-side-note">YANGI UZILGAN · TABIIY YETILGAN</span>
            <div className="hero-art-bottom"><span>01</span><span>Hosilning har donasida mehr bor.</span></div>
          </div>
          <span className="hero-background-word" aria-hidden="true">LIMON</span>
        </section>

        <div className="marquee" aria-label="Limon bog‘i — tabiatdan dasturxoningizga">
          <div className="marquee-track">
            {[0, 1].map((repeat) => (
              <span key={repeat}>TABIIY YETILGAN <b>✳</b> QO‘LDA TAYYORLANGAN <b>✳</b> LIMON BOG‘I <b>✳</b> MEHR BILAN SARALANGAN <b>✳</b></span>
            ))}
          </div>
        </div>

        <StoryScroll onOrder={() => openOrder()} />

        <section className="products-section" id="mahsulotlar">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BOG‘IMIZDAN — SIZGA</p>
              <h2>Yaxshiliklar<br /><em>savatda.</em></h2>
            </div>
            <p className="section-intro">Har biri tabiiy masalliqlardan, mehr va e’tibor bilan tayyorlandi. O‘zingizga yoqqanini tanlang.</p>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onOrder={openOrder} />
            ))}
          </div>
          <div className="shipping-note"><span>✳</span> Buyurtmalarni yetkazib berish tafsilotlari telefon orqali kelishiladi.</div>
        </section>

        <section className="closing-section" id="aloqa">
          <div className="closing-copy">
            <p className="eyebrow">BOG‘IMIZDAGI TA’MNI HIS QILING</p>
            <h2>Bir quti quyosh<br /><em>siz tomonga.</em></h2>
            <p>Hosilimiz haqida savolingiz bormi? Biz bilan bog‘laning — mamnuniyat bilan javob beramiz.</p>
            <button className="button button-light" type="button" onClick={() => openOrder()}>Buyurtma qoldirish <ArrowUpRight size={16} /></button>
          </div>
          <div className="closing-lemon">🍋</div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#bosh-sahifa"><span className="brand-mark"><Leaf size={17} /></span>Limon<span className="brand-light">bog‘i</span></a>
        <p>Tabiatdan dasturxoningizga. © {new Date().getFullYear()} Limon bog‘i</p>
        <div className="footer-links">
          <a href="tel:+998901234567" aria-label="Telefon"><Phone size={17} /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
          <span aria-label="Farg‘ona"><MapPin size={17} /> Farg‘ona</span>
        </div>
      </footer>
      <OrderModal isOpen={orderOpen} onClose={() => setOrderOpen(false)} initialProduct={initialProduct} />
    </>
  );
}
