
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import {
  ArrowLeft,
  Home,
  Search,
  Terminal,
  AlertCircle
} from "lucide-react";

export default function NotFound() {
  const containerRef = useRef(null);
  const numberRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        numberRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.7
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power4.out"
        }
      )
        .fromTo(
          textRef.current,
          {
            opacity: 0,
            y: 30
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out"
          },
          "-=0.5"
        )
        .fromTo(
          buttonRef.current,
          {
            opacity: 0,
            y: 20
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out"
          },
          "-=0.3"
        );

      gsap.to(glowRef.current, {
        opacity: 0.35,
        scale: 1.3,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      gsap.to(".floating-line", {
        y: -15,
        duration: 2,
        stagger: 0.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#000000] px-5 py-16 text-white"
    >

      <div
        ref={glowRef}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#01A0E9] opacity-20 blur-[130px]"
      />

      <div className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#01A0E9 1px, transparent 1px), linear-gradient(90deg, #01A0E9 1px, transparent 1px)",
          backgroundSize: "55px 55px"
        }}
      />

      <div className="floating-line absolute left-[12%] top-[20%] h-20 w-px bg-gradient-to-b from-transparent via-[#01A0E9] to-transparent opacity-50" />

      <div className="floating-line absolute right-[15%] top-[35%] h-28 w-px bg-gradient-to-b from-transparent via-[#01A0E9] to-transparent opacity-40" />

      <div className="floating-line absolute bottom-[15%] left-[25%] h-16 w-px bg-gradient-to-b from-transparent via-[#01A0E9] to-transparent opacity-40" />

      <section className="relative z-10 mx-auto w-full max-w-3xl text-center">

        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#01A0E9]/30 bg-[#01A0E9]/10 px-4 py-2">
          <AlertCircle size={15} className="text-[#01A0E9]" />

          <span className="text-xs font-bold tracking-[2px] text-[#01A0E9]">
            ERROR 404 · PAGE NOT FOUND
          </span>
        </div>

        <div
          ref={numberRef}
          className="relative select-none"
        >
          <h1 className="text-[120px] font-black leading-none tracking-[-12px] sm:text-[190px] sm:tracking-[-18px]">

            <span className="text-white">4</span>

            <span className="text-[#01A0E9]">
              0
            </span>

            <span className="text-white">4</span>

          </h1>

          <div className="absolute inset-0 -z-10 flex items-center justify-center">
            <span className="text-[120px] font-black tracking-[-12px] text-[#01A0E9] opacity-20 blur-2xl sm:text-[190px]">
              404
            </span>
          </div>
        </div>

        <div ref={textRef} className="mt-8">

          <h2 className="text-2xl font-bold sm:text-4xl">
            Lost in <span className="text-[#01A0E9]">Space?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[#B9D1E2] sm:text-base">
            The page you're looking for doesn't exist, has been moved,
            or the URL might be incorrect.
          </p>

        </div>

        <div
          ref={buttonRef}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >

          <Link
            to="/"
            className="group flex items-center gap-3 rounded-xl bg-[#01A0E9] px-6 py-3.5 text-sm font-bold text-black transition duration-300 hover:bg-white"
          >
            <Home size={18} />

            Back to Home

            <ArrowLeft
              size={17}
              className="rotate-180 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="flex items-center gap-3 rounded-xl border border-[#01A0E9]/40 px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:border-[#01A0E9] hover:bg-[#01A0E9]/10"
          >
            <ArrowLeft size={18} />

            Go Back
          </button>

        </div>

        <div className="mx-auto mt-16 flex max-w-md items-center justify-center gap-3 border-t border-white/10 pt-6">

          <Terminal size={17} className="text-[#01A0E9]" />

          <p className="text-xs tracking-wide text-[#B9D1E2]">
            SYSTEM STATUS:
            <span className="ml-2 font-bold text-[#01A0E9]">
              PAGE UNAVAILABLE
            </span>
          </p>

        </div>

        <p className="mt-5 text-xs text-white/30">
          © {new Date().getFullYear()} · All rights reserved.
        </p>

      </section>
    </main>
  );
}
