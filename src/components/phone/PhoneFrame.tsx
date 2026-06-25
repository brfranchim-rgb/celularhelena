import { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="w-full flex items-stretch sm:items-center justify-center sm:p-6"
      style={{
        background: "radial-gradient(ellipse at center, #1a1a1f, #000)",
        minHeight: "100dvh",
      }}
    >
      <div
        className="relative w-full sm:max-w-[400px] sm:aspect-[9/19.5] sm:rounded-[48px] overflow-hidden sm:border-[10px] border-[hsl(0_0%_8%)] sm:shadow-[0_50px_120px_-20px_rgba(0,0,0,0.8),inset_0_0_2px_rgba(255,255,255,0.1)]"
        style={{ minHeight: "100dvh" }}
      >
        {/* Dynamic island (desktop frame only) */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[110px] h-[32px] bg-black rounded-full z-50 hidden sm:block" />
        {/* Screen */}
        <div className="absolute inset-0 phone-wallpaper overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
}
