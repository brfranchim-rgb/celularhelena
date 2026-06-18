import { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-0 sm:p-6" style={{ background: "radial-gradient(ellipse at center, #1a1a1f, #000)" }}>
      <div
        className="relative w-full max-w-[400px] aspect-[9/19.5] sm:rounded-[48px] overflow-hidden sm:border-[10px] border-[hsl(0_0%_8%)] sm:shadow-[0_50px_120px_-20px_rgba(0,0,0,0.8),inset_0_0_2px_rgba(255,255,255,0.1)]"
        style={{ minHeight: "100dvh", maxHeight: "100dvh" }}
      >
        {/* Dynamic island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[110px] h-[32px] bg-black rounded-full z-50 hidden sm:block" />
        {/* Screen */}
        <div className="absolute inset-0 phone-wallpaper overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
