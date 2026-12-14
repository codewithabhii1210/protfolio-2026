import { useEffect, useRef } from "react";
import gsap from "gsap";
// Loader: progress ring + % counter in the centre, name below, then two curtains split open to reveal the hero
export default function Intro({ onDone }) {
  const root = useRef(),
    num = useRef(),
    bar = useRef();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.current.style.display = "none";
      onDone();
      return;
    }
    document.body.style.overflow = "hidden";
    const c = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        root.current.style.display = "none";
        onDone();
      },
    });
    tl.from(".loader", {
      scale: 0.85,
      opacity: 0,
      duration: 0.4,
      ease: "power3.out",
    })
      .from(
        ".intro-name span",
        { yPercent: 110, duration: 0.5, stagger: 0.04, ease: "power3.out" },
        0.2,
      )
      .to(
        c,
        {
          v: 100,
          duration: 1,
          ease: "power2.inOut",
          onUpdate: () => {
            num.current.textContent = Math.round(c.v);
            bar.current.style.strokeDashoffset = 100 - c.v;
          },
        },
        0.15,
      )
      .to(
        ".loader",
        { scale: 0.7, opacity: 0, duration: 0.4, ease: "power3.in" },
        "+=.1",
      )
      .to(
        ".intro-name span",
        { yPercent: -110, duration: 0.3, stagger: 0.02 },
        "<",
      )
      .addLabel("open")
      .to(
        ".curtain.top",
        { yPercent: -100, duration: 0.8, ease: "expo.inOut" },
        "open",
      )
      .to(
        ".curtain.bot",
        { yPercent: 100, duration: 0.8, ease: "expo.inOut" },
        "open",
      );
    return () => {
      tl.kill();
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="curtain top" />
      <div className="curtain bot" />
      <div className="loader">
        <svg viewBox="0 0 120 120">
          <circle className="trk" cx="60" cy="60" r="54" />
          <circle
            ref={bar}
            className="bar"
            cx="60"
            cy="60"
            r="54"
            pathLength="100"
          />
        </svg>
        <i className="orbit" />
        <p className="pct">
          <span ref={num}>0</span>
          <small>%</small>
        </p>
      </div>
      <p className="intro-name">
        {"ABHI SINGH".split("").map((ch, i) => (
          <i key={i}>
            <span>{ch === " " ? "\u00a0" : ch}</span>
          </i>
        ))}
      </p>
    </div>
  );
}
