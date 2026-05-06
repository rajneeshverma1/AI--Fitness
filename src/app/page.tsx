"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Shield, Link as LinkIcon, Heart, User, Activity } from "lucide-react";
import Navbar from "./_components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-amby-bg selection:bg-amby-teal/20">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 md:px-12 flex flex-col items-center justify-center text-center overflow-hidden max-w-7xl mx-auto">
        {/* Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-amby-gradient pointer-events-none -z-10" />

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black/5 shadow-sm mb-8 animate-fade-in transition-all hover:shadow-md">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-amby-text-muted">Your training coach, ready when you are</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-amby-text mb-6">
          Train with <span className="bg-gradient-to-r from-amby-teal to-green-500 bg-clip-text text-transparent">clarity.</span>
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl text-lg md:text-xl text-amby-text-muted leading-relaxed mb-10">
          Get a personalized weekly training plan that adapts to your goals, schedule, and recovery.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
          <Button className="h-14 px-10 text-lg bg-amby-teal hover:bg-amby-teal-dark text-white rounded-full shadow-[0_4px_14px_0_rgba(99,171,155,0.39)] transition-all hover:scale-105 active:scale-95 group">
            Join Waitlist
          </Button>
          <Button variant="ghost" className="h-14 px-10 text-lg bg-white hover:bg-gray-50 text-amby-text rounded-full shadow-sm border border-black/5 transition-all hover:scale-105 active:scale-95 group">
            See How It Works
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-8 text-amby-text-muted/60 text-sm font-medium">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-amby-teal" />
            <span>~2 min setup</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-amby-teal" />
            <span>Private by default</span>
          </div>
          <div className="flex items-center gap-2">
            <LinkIcon className="w-4 h-4 text-amby-teal" />
            <span>Connect data anytime</span>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="mt-auto border-t border-black/5 py-12 px-6 md:px-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-10 h-10 rounded-full bg-amby-teal/10 flex items-center justify-center text-amby-teal transition-colors group-hover:bg-amby-teal group-hover:text-white">
              <Heart className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-amby-text">Recovery-aware coaching</span>
          </div>
          
          <div className="flex items-center gap-4 group cursor-default">
            <div className="w-10 h-10 rounded-full bg-amby-teal/10 flex items-center justify-center text-amby-teal transition-colors group-hover:bg-amby-teal group-hover:text-white">
              <User className="w-5 h-5" />
            </div>
            <span className="text-sm font-semibold text-amby-text">Built for every fitness journey</span>
          </div>

          <div className="flex items-center gap-4 group cursor-default">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">A</div>
              <div className="w-8 h-8 rounded-full bg-black border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">G</div>
              <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">S</div>
            </div>
            <span className="text-sm font-semibold text-amby-text">Works with Apple Health, Garmin, Strava</span>
          </div>
        </div>
      </section>
    </main>
  );
}
