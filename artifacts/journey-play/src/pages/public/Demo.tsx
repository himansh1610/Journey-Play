import React from 'react';
import { Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Demo() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center mb-8">
        <h1 className="text-4xl font-serif font-bold mb-4">Traveler Experience</h1>
        <p className="text-muted-foreground">Scan a QR code to enter the portal.</p>
        <Link to="/" className="text-primary hover:underline text-sm font-medium mt-4 inline-block">← Back to Home</Link>
      </div>

      <div className="relative z-10 w-[375px] h-[812px] bg-black rounded-[40px] border-[8px] border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Notch */}
        <div className="absolute top-0 inset-x-0 h-6 bg-neutral-800 rounded-b-2xl mx-24 z-50 flex items-center justify-center gap-2">
          <div className="w-12 h-1.5 rounded-full bg-black" />
          <div className="w-2 h-2 rounded-full bg-blue-900 border border-blue-800" />
        </div>

        {/* Demo Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-card">
          <Smartphone className="w-16 h-16 text-muted-foreground mb-6" />
          <h2 className="text-2xl font-bold mb-2">Ready to Connect</h2>
          <p className="text-sm text-muted-foreground mb-8">Click below to simulate scanning a ticket QR code and launching the traveler app.</p>
          
          <Link to="/journey/activate" className="w-full">
            <button className="w-full h-12 rounded-lg bg-primary text-primary-foreground font-bold shadow-[var(--glow-cyan)] hover:bg-primary/90 transition-colors">
              Simulate QR Scan
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
