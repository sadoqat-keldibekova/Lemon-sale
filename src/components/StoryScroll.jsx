import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Droplets, Leaf, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneIllustration from "./SceneIllustration.jsx";

gsap.registerPlugin(ScrollTrigger);

const storyStages = [
  {
    eyebrow: "01 — BOG‘IMIZ",
    title: <>Quyoshda pishgan,<br /><em>mehr bilan uzilgan.</em></>,
    description: "Har bir limon daraxtda tabiiy yetiladi. Biz uni ayni vaqtida uzib, xushbo‘yligi va mazali nordonligini saqlab qolamiz.",
    note: "Tabiiy yetilgan limon",
    icon: Leaf,
    hotspot: "Daraxtda tabiiy pishadi",
  },
  {
    eyebrow: "02 — YANGI SIQILGAN",
    title: <>Bir qultumda<br /><em>yoz nafasi.</em></>,
    description: "Yangi uzilgan limonlar qo‘lda siqiladi. Ozgina asal va toza suv bilan tayyorlangan limonad — kuningizga tetiklik qo‘shadi.",
    note: "Yangi siqilgan sharbat",
    icon: Droplets,
    hotspot: "Faqat yangi siqilgan sharbat",
  },
  {
    eyebrow: "03 — UY RETSEPTI",
    title: <>Sekin pishgan,<br /><em>uzoq esda qolgan.</em></>,
    description: "Limon po‘stlog‘i va mevasini an’anaviy usulda, shoshmasdan pishiramiz. Sun’iy rang va ta’m kuchaytirgichlarsiz.",
    note: "Tabiiy tarkib",
    icon: Sparkles,
    hotspot: "An’anaviy retsept, tabiiy tarkib",
  },
  {
    eyebrow: "04 — SIZ UCHUN SARALANDI",
    title: <>Bog‘imizdan<br /><em>dasturxoningizga.</em></>,
    description: "Saralangan hosilimiz va limondan tayyorlangan mahsulotlarni bir joyga jamladik. O‘zingizga yoqqanini tanlang — buyurtmangizni tayyorlaymiz.",
    note: "Toza va ehtiyotkor qadoq",
    icon: Check,
    hotspot: "Saralangan limonlar, tayyor qadoqda",
  },
];

function Hotspot({ label, className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`hotspot-wrap ${className}`}>
      <button
        className={`hotspot${open ? " hotspot-active" : ""}`}
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="hotspot-popover"
            initial={{ opacity: 0, y: 7, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.97 }}
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function StoryScroll({ onOrder }) {
  const stagesRef = useRef([]);
  const sceneRef = useRef(null);
  const [activeStage, setActiveStage] = useState(0);
  const current = storyStages[activeStage];
  const CurrentIcon = current.icon;

  useEffect(() => {
    const triggers = stagesRef.current.filter(Boolean).map((element, index) =>
      ScrollTrigger.create({
        trigger: element,
        start: "top 58%",
        end: "bottom 42%",
        onEnter: () => setActiveStage(index),
        onEnterBack: () => setActiveStage(index),
      }),
    );
    return () => triggers.forEach((trigger) => trigger.kill());
  }, []);

  useEffect(() => {
    if (!sceneRef.current) return undefined;
    const tween = gsap.fromTo(
      sceneRef.current,
      { opacity: 0.55, y: 16, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "power2.out" },
    );
    return () => tween.kill();
  }, [activeStage]);

  return (
    <section className="story-section" id="hikoya" aria-label="Limon bog‘i hikoyasi">
      <div className="story-layout">
        <div className="story-visual-column">
          <div className="story-visual-sticky">
            <div className="visual-topline">
              <span className="visual-kicker">LIMON BOG‘I · HOSIL MAVSUMI</span>
              <span className="visual-index">0{activeStage + 1}<i> / 04</i></span>
            </div>
            <div className="scene-frame" ref={sceneRef}>
              <AnimatePresence mode="wait">
                <motion.div
                  className="scene-stage"
                  key={activeStage}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.42 }}
                >
                  <SceneIllustration stage={activeStage} />
                </motion.div>
              </AnimatePresence>
              <Hotspot label={current.hotspot} className={`hotspot-${activeStage}`} />
              <div className="visual-caption">
                <span className="caption-icon"><CurrentIcon size={16} /></span>
                <span>{current.note}</span>
                <span className="caption-dot" />
              </div>
            </div>
            <div className="visual-footer">
              <span>Tabiatdan olingan lazzat</span>
              <span>↓ Scroll qiling</span>
            </div>
          </div>
        </div>

        <div className="story-copy-column">
          {storyStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <article
                className={`story-step${activeStage === index ? " story-step-active" : ""}`}
                key={stage.eyebrow}
                ref={(element) => { stagesRef.current[index] = element; }}
                aria-label={`${index + 1}-bosqich: ${stage.eyebrow}`}
              >
                <span className="step-count">0{index + 1} <span>—</span> 04</span>
                <p className="eyebrow">{stage.eyebrow}</p>
                <h2>{stage.title}</h2>
                <p className="story-description">{stage.description}</p>
                <div className="step-foot">
                  <span><Icon size={16} /> {stage.note}</span>
                  {index === 3 && (
                    <a href="#mahsulotlar" className="text-link">Mahsulotlarni ko‘rish <ArrowUpRight size={16} /></a>
                  )}
                  {index < 3 && <ArrowDown className="step-arrow" size={18} />}
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="story-progress" aria-hidden="true">
        {storyStages.map((stage, index) => (
          <span className={index === activeStage ? "progress-active" : ""} key={stage.eyebrow} />
        ))}
      </div>
      <button className="story-order-float" type="button" onClick={onOrder}>
        Buyurtma <ArrowUpRight size={16} />
      </button>
    </section>
  );
}
