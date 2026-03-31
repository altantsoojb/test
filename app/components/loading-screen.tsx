"use client";

import { useEffect, useRef, useState } from "react";

const TIPS = [
  "Collect tokens to unlock exclusive Year of the Horse rewards",
  "Golden Tickets multiply your token earnings this season",
  "Complete daily missions for bonus event rewards",
  "Trade tokens at the event shop before the season ends",
];

const BG_URL =
  "/loading-screen.png"; // Replace with your actual image path or URL

interface Spark {
  id: number;
  left: string;
  bottom: string;
  duration: string;
  delay: string;
  size: string;
  color: string;
}

export default function Standoff2LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const progressRef = useRef(0);

  // Generate sparks on mount (client only)
  useEffect(() => {
    const generated: Spark[] = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 60 + 5}%`,
      bottom: `${15 + Math.random() * 30}%`,
      duration: `${2 + Math.random() * 3}s`,
      delay: `${Math.random() * 4}s`,
      size: `${2 + Math.random() * 3}px`,
      color: Math.random() > 0.5 ? "#ff6600" : "#ffcc00",
    }));
    setSparks(generated);
  }, []);

  // Animate progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      progressRef.current =
        progressRef.current >= 100 ? 0 : progressRef.current + Math.random() * 2.5;
      setProgress(Math.min(100, Math.floor(progressRef.current)));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Rotate tips
  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
        className="relative w-full overflow-hidden rounded-lg bg-[#0a0000]"
        style={{ aspectRatio: "16/9", maxHeight: 440 }}
      >
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BG_URL}
          alt="Standoff 2 Loading Screen"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dark gradient overlay — bottom-heavy vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)",
          }}
        />

        {/* Floating ember sparks */}
        {sparks.map((spark) => (
          <div
            key={spark.id}
            className="s2-spark absolute rounded-full opacity-0"
            style={{
              left: spark.left,
              bottom: spark.bottom,
              width: spark.size,
              height: spark.size,
              background: spark.color,
              animationDuration: spark.duration,
              animationDelay: spark.delay,
            }}
          />
        ))}

        {/* Version badge — top right */}
        <span className="absolute right-3 top-2.5 font-mono text-[11px] tracking-wide text-white/35">
          v0.37.1
        </span>

        {/* Bottom bar */}
        <div
          className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 px-4 py-3"
          style={{
            background: "rgba(0,0,0,0.65)",
            borderTop: "1px solid rgba(200,50,0,0.35)",
          }}
        >
          {/* Progress row */}
          <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap text-[11px] uppercase tracking-widest text-neutral-500">
              Loading
            </span>

            {/* Track */}
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full transition-[width] duration-100"
                style={{
                  width: `${progress}%`,
                  background: "linear-gradient(90deg, #cc2200, #ff7700)",
                  boxShadow: "0 0 8px rgba(255,68,0,0.67)",
                }}
              />
            </div>

            <span className="min-w-[38px] text-right text-[11px] font-semibold text-[#dd4400]">
              {progress}%
            </span>
          </div>

          {/* Tip row */}
          <div className="flex items-center gap-1.5">
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-wide text-[#cc4400]">
              TIP
            </span>
            <span className="truncate font-sans text-[10px] text-neutral-500">
              {TIPS[tipIndex]}
            </span>
          </div>
        </div>
      </div>
  );
}