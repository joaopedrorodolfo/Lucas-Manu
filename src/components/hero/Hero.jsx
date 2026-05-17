import "./hero.css";
import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import fotohero from "../../assets/fotohero.png";
import foto1 from "../../assets/foto1.png";
import foto2 from "../../assets/foto2.png";
import foto3 from "../../assets/foto3.png";
import foto4 from "../../assets/foto11.jpg";

gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroTextRef     = useRef(null);
  const scrollHintRef   = useRef(null);
  const captionRef      = useRef(null);
  const spacerRef       = useRef(null);
  const contentInnerRef = useRef(null);
  const cardGridRef     = useRef(null);
  const frasinhaRef     = useRef(null);
  const nomeCasalRef    = useRef(null); // ← ref novo para o nomecasal

  const photoWrapRef  = useRef(null);
  const photoTLRef    = useRef(null);
  const photoBLRef    = useRef(null);
  const photoTRRef    = useRef(null);
  const photoBRRef    = useRef(null);
  const overlayTextRef = useRef(null);
  const footerRef     = useRef(null);

  useEffect(() => {
    const wrap    = photoWrapRef.current;
    const heroTxt = heroTextRef.current;
    const hint    = scrollHintRef.current;
    const caption = captionRef.current;
    const spacer  = spacerRef.current;
    const photoTL = photoTLRef.current;
    const photoBL = photoBLRef.current;
    const photoTR = photoTRRef.current;
    const photoBR = photoBRRef.current;

    if (!wrap || !heroTxt || !hint || !caption || !spacer) return;

    function calc() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isMobile = vw < 640;
      const isTablet = vw >= 640 && vw < 1024;

      const fotoW = isMobile
        ? vw * 0.82
        : isTablet
          ? vw * 0.50
          : Math.min(vw * 0.32, 480);

      const fotoH = Math.min(fotoW * (4 / 3), vh * 0.78);

      const sideW_lg = isMobile ? 0 : isTablet ? vw * 0.22 : Math.min(vw * 0.20, 300);
      const sideW_sm = isMobile ? 0 : isTablet ? vw * 0.18 : Math.min(vw * 0.17, 250);
      const gap      = isMobile ? 0 : isTablet ? vw * 0.03 : vw * 0.025;
      const xSide    = fotoW / 2 + gap + sideW_lg / 2;

      const yTL = -(fotoH * 0.18);
      const yBL =  (fotoH * 0.32);
      const yTR = -(fotoH * 0.28);
      const yBR =  (fotoH * 0.22);

      const hTL = sideW_lg * 1.25;
      const hBL = sideW_sm * 1.0;
      const hTR = sideW_sm * 1.1;
      const hBR = sideW_lg * 1.45;

      return { vw, vh, fotoW, fotoH, xSide, yTL, yBL, yTR, yBR,
               sideW_lg, sideW_sm, hTL, hBL, hTR, hBR, isMobile, gap };
    }

    function initWrap() {
      const { vw, vh } = calc();
      gsap.set(wrap, {
        position: "absolute",
        top: "50%", left: "50%",
        xPercent: -50, yPercent: -50,
        width: vw, height: vh,
        borderRadius: 0,
      });
    }
    initWrap();

    gsap.set([heroTxt, hint], { opacity: 1, y: 0 });

    function initSides() {
      const c = calc();
      const sides = [
        [photoTL, c.sideW_lg, c.hTL],
        [photoBL, c.sideW_sm, c.hBL],
        [photoTR, c.sideW_sm, c.hTR],
        [photoBR, c.sideW_lg, c.hBR],
      ];
      sides.forEach(([el, w, h]) => {
        if (!el) return;
        gsap.set(el, { width: w, height: h, opacity: 0 });
        el.style.display = c.isMobile ? "none" : "block";
      });
    }
    initSides();

    function positionCaption() {
      const c = calc();
      gsap.set(caption, {
        position:   "fixed",
        top:        `calc(50vh + ${c.fotoH / 2 + 14}px)`,
        left:       "50%",
        xPercent:   -50,
        opacity:    0,
        visibility: "visible",
        zIndex:     200,
        fontSize:   c.isMobile ? "1.2rem" : "",
        transition: "opacity 0.4s ease",
      });
    }
    positionCaption();

    let tl;
    function buildTimeline() {
      if (tl) { tl.kill(); ScrollTrigger.getAll().forEach(s => s.kill()); }

      gsap.set([heroTxt, hint], { opacity: 1, y: 0 });

      const c = calc();

      tl = gsap.timeline({
        scrollTrigger: {
          trigger: spacer,
          start: "top top",
          end: "+=200%",
          scrub: 1,
          pin: ".scene",
          anticipatePin: 1,
          onUpdate(self) {
            if (self.progress >= 0.4 && self.direction === 1) {
              caption.style.opacity = "1";
              caption.style.visibility = "visible";
            } else if (self.progress < 0.4) {
              caption.style.opacity = "0";
            }
          },
          onLeaveBack() {
            caption.style.opacity = "0";
            caption.style.visibility = "hidden";
            gsap.set([heroTxt, hint], { opacity: 1, y: 0 });
          },
          onEnterBack()  { caption.style.visibility = "visible"; },
          onLeave()      { caption.style.opacity = "0"; caption.style.visibility = "hidden"; },
        },
      });

      tl.to(wrap, {
        width: c.fotoW, height: c.fotoH,
        borderRadius: "20px",
        duration: 1,
      }, 0);

      tl.fromTo(
        [heroTxt, hint],
        { opacity: 1, y: 0 },
        { opacity: 0, y: -60, duration: 0.5 },
      0);

      if (!c.isMobile) {
        tl.fromTo(photoTL,
          { x: -c.vw,    y: -c.vh * 0.5, opacity: 0 },
          { x: -c.xSide, y: c.yTL,       opacity: 1, duration: 0.8 }, 0.2);

        tl.fromTo(photoBL,
          { x: -c.vw,    y:  c.vh * 0.5, opacity: 0 },
          { x: -c.xSide, y: c.yBL,       opacity: 1, duration: 0.8 }, 0.2);

        tl.fromTo(photoTR,
          { x:  c.vw,    y: -c.vh * 0.5, opacity: 0 },
          { x:  c.xSide, y: c.yTR,       opacity: 1, duration: 0.8 }, 0.2);

        tl.fromTo(photoBR,
          { x:  c.vw,    y:  c.vh * 0.5, opacity: 0 },
          { x:  c.xSide, y: c.yBR,       opacity: 1, duration: 0.8 }, 0.2);
      }
    }

    buildTimeline();

    let resizeTimer;
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initWrap();
        initSides();
        positionCaption();
        buildTimeline();
      }, 150);
    }
    window.addEventListener("resize", onResize);

    // ── IntersectionObserver ─────────────────────────────────────────────────
    // Observa todos os elementos que precisam de animação ao entrar na tela,
    // incluindo o nomeCasal — isso garante que a animação só dispara quando
    // o elemento for visível, em qualquer tamanho de tela.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.15 });

    if (contentInnerRef.current) observer.observe(contentInnerRef.current);
    if (frasinhaRef.current)     observer.observe(frasinhaRef.current);
    if (nomeCasalRef.current)    observer.observe(nomeCasalRef.current); // ← observa o nomecasal
    if (cardGridRef.current) {
      Array.from(cardGridRef.current.children).forEach(el => observer.observe(el));
    }

    return () => {
      if (tl) tl.kill();
      ScrollTrigger.getAll().forEach(s => s.kill());
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="spacer" ref={spacerRef}>
        <div className="scene">

          <div className="photo-wrap" ref={photoWrapRef}>
            <img src={fotohero} alt="Foto principal" />

            <div className="hero-text" ref={heroTextRef}>
              <h1>Lucas & Manu</h1>
            </div>

            <div className="scroll-hint" ref={scrollHintRef}>Role para baixo</div>
          </div>

          <div className="photo photo-top-left"     ref={photoTLRef}>
            <img src={foto1} alt="Foto 1" />
          </div>
          <div className="photo photo-bottom-left"  ref={photoBLRef}>
            <img src={foto2} alt="Foto 2" />
          </div>
          <div className="photo photo-top-right"    ref={photoTRRef}>
            <img src={foto4} alt="Foto 3" />
          </div>
          <div className="photo photo-bottom-right" ref={photoBRRef}>
            <img src={foto3} alt="Foto 4" />
          </div>

        </div>
      </div>

      {ReactDOM.createPortal(
        <div className="caption" ref={captionRef}></div>,
        document.body
      )}

      <section className="frasehero">
        <div className="frasinha" ref={frasinhaRef}>
          {/* ref adicionado no nomecasal — observer vai adicionar .visible ao entrar na tela */}
          <div className="nomecasal" ref={nomeCasalRef}>
            <p>Lucas & Manu</p>
          </div>
          <p>
            "O Amor tudo sofre, tudo crê, tudo espera, tudo suporta."<br />
            1 Coríntios 13:7
          </p>
        </div>
      </section>

      <div className="grid" ref={cardGridRef}>
        <div className="card">
          <img src={foto1} alt="montanha 1" />
        </div>
        <div className="card">
          <img src={foto2} alt="montanha 2" />
        </div>
        <div className="card">
          <img src={foto3} alt="montanha 3" />
        </div>
      </div>
    </>
  );
}

export default Hero;