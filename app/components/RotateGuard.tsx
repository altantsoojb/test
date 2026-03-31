"use client";

import { useEffect, useState } from "react";

function RotateIcon() {
  return (
    <svg
      viewBox="0 0 64 64"
      className="h-16 w-16 text-white/70"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="20" y="8" width="24" height="40" rx="4" />
      <circle cx="32" cy="43" r="1.5" fill="currentColor" stroke="none" />
      <path d="M10 32 A22 22 0 0 1 54 32" />
      <polyline points="50,26 54,32 48,34" />
    </svg>
  );
}

function useIsMobilePortrait() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const isMobile = window.innerWidth < 1024;
      const isPortrait = window.innerHeight > window.innerWidth;
      setShow(isMobile && isPortrait);
    };

    check();
    window.addEventListener("resize", check);
    window.screen.orientation?.addEventListener("change", check);

    return () => {
      window.removeEventListener("resize", check);
      window.screen.orientation?.removeEventListener("change", check);
    };
  }, []);

  return show;
}

export default function RotateGuard() {
  const show = useIsMobilePortrait();

  if (!show) return null;

  return (
    <>
      <style>{`
        @keyframes rotate-phone {
          0%, 100% { transform: rotate(0deg); }
          40%, 60% { transform: rotate(90deg); }
        }
        .rotate-phone-icon { animation: rotate-phone 2.5s ease-in-out infinite; }
      `}</style>

      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-black">
        <div className="rotate-phone-icon">
          <RotateIcon />
        </div>
        <p className="text-center text-sm uppercase tracking-widest text-white/60">
          Rotate your device
        </p>
      </div>
    </>
  );
}