"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-20 bg-amby-bg/80 backdrop-blur-md border-b border-black/5">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-amby-teal/10 rounded-xl flex items-center justify-center border border-amby-teal/20">
          <span className="text-amby-teal font-bold text-2xl tracking-tighter">T</span>
        </div>
        <span className="text-2xl font-bold tracking-tight text-amby-teal">TrainiAI</span>
      </div>

      <div className="hidden md:flex items-center gap-10">
        <Link href="#" className="text-[15px] font-semibold text-amby-text/70 hover:text-amby-teal transition-colors">How It Works</Link>
        <Link href="#" className="text-[15px] font-semibold text-amby-text/70 hover:text-amby-teal transition-colors">Features</Link>
        <Link href="#" className="text-[15px] font-semibold text-amby-text/70 hover:text-amby-teal transition-colors">Who It's For</Link>
        <Link href="#" className="text-[15px] font-semibold text-amby-text/70 hover:text-amby-teal transition-colors">FAQ</Link>
      </div>

      <Button className="bg-amby-teal hover:bg-amby-teal-dark text-white rounded-full px-8 h-12 text-[15px] font-bold shadow-[0_4px_14px_0_rgba(99,171,155,0.39)] transition-all hover:scale-105 active:scale-95">
        Join Waitlist
      </Button>
    </nav>
  );
}
