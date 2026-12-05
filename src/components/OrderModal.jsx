import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { formatPrice, products } from "../data/products.js";

export default function OrderModal({ isOpen, onClose, initialProduct }) {
  const [submitted, setSubmitted] = useState(false);
  const [selectedId, setSelectedId] = useState(initialProduct?.id ?? products[0].id);
  const selectedProduct = products.find((product) => product.id === selectedId) ?? products[0];

  useEffect(() => {
    if (!isOpen) return undefined;
    setSubmitted(false);
    setSelectedId(initialProduct?.id ?? products[0].id);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, initialProduct, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="order-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" aria-label="Yopish" onClick={onClose}><X size={20} /></button>
        {!submitted ? (
          <>
            <span className="modal-eyebrow">BOG‘IMIZDAN SIZGA</span>
            <h2 id="modal-title">Buyurtma berish</h2>
            <p className="modal-intro">Ma’lumotlaringizni qoldiring, buyurtmangizni kelishib olamiz.</p>
            <form className="order-form" onSubmit={handleSubmit}>
              <label>
                Ismingiz
                <input name="name" type="text" placeholder="Masalan, Madina" autoComplete="name" required />
              </label>
              <label>
                Telefon raqamingiz
                <input name="phone" type="tel" placeholder="+998 90 123 45 67" autoComplete="tel" minLength={9} required />
              </label>
              <label>
                Mahsulot
                <select name="product" value={selectedId} onChange={(event) => setSelectedId(event.target.value)}>
                  {products.map((product) => (
                    <option value={product.id} key={product.id}>{product.name} — {product.detail}</option>
                  ))}
                </select>
              </label>
              <div className="modal-price"><span>Mahsulot narxi</span><strong>{formatPrice(selectedProduct.price)}</strong></div>
              <button className="button button-dark modal-submit" type="submit">Buyurtmani yuborish <span>→</span></button>
              <p className="form-note">Yetkazib berish shartlarini telefon orqali kelishamiz.</p>
            </form>
          </>
        ) : (
          <div className="order-success" role="status">
            <span className="success-icon"><Check size={26} /></span>
            <span className="modal-eyebrow">RAHMAT!</span>
            <h2 id="modal-title">So‘rovingiz tayyor.</h2>
            <p>Bu namoyish versiyasi: buyurtma hozircha serverga yuborilmadi. Haqiqiy yuborish uchun forma backend yoki Telegram/CRM xizmatiga ulanishi kerak.</p>
            <button className="button button-dark modal-submit" type="button" onClick={onClose}>Tushunarli</button>
          </div>
        )}
      </section>
    </div>
  );
}
