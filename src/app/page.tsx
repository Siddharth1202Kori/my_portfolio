"use client";

import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-white/30">
      {/* Scroll Container */}
      <div className="relative h-[500vh]">
        {/* Canvas Layer */}
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ScrollyCanvas numFrames={120} />
        </div>

        {/* Text Overlay Layer - overlaps the canvas */}
        <div className="absolute inset-0 pointer-events-none">
          <Overlay />
        </div>
      </div>

      {/* Projects Section - appears after scroll */}
      <Projects />

      {/* Footer / Credits */}
      <footer className="py-12 text-center text-sm text-gray-600">
        <p>© {new Date().getFullYear()} Portfolio. Built with Next.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
