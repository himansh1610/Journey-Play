import React, { useState } from 'react';
import { Play, Maximize, Volume2, Settings, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Player() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Video Area */}
      <div className="relative flex-1 bg-neutral-900 flex items-center justify-center overflow-hidden">
        {/* Mock Video Content */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80')] bg-cover bg-center opacity-50" />
        
        {/* Top Controls Overlay */}
        <div className="absolute top-0 left-0 right-0 p-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between z-10">
          <Link to="/journey/content" className="p-2 rounded-full bg-black/50 text-white backdrop-blur">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="text-white text-center">
            <h3 className="font-medium text-sm">Inception</h3>
            <p className="text-xs text-white/70">Playing via local network</p>
          </div>
          <div className="w-9" /> {/* Spacer */}
        </div>

        {/* Center Play/Pause Overlay */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="absolute inset-0 z-0 flex items-center justify-center"
        >
          {!isPlaying && (
            <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur flex items-center justify-center text-white">
              <Play className="w-8 h-8 ml-1" />
            </div>
          )}
        </button>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent z-10 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-white/80 font-mono">01:24:05</span>
            <div className="flex-1 h-1 bg-white/20 rounded-full relative cursor-pointer">
              <div className="absolute top-0 left-0 bottom-0 w-1/3 bg-primary rounded-full" />
              <div className="absolute top-1/2 left-1/3 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
            </div>
            <span className="text-xs text-white/80 font-mono">02:28:00</span>
          </div>
          
          <div className="flex items-center justify-between text-white">
            <div className="flex gap-4">
              <button onClick={() => setIsPlaying(!isPlaying)}>
                {isPlaying ? <div className="w-5 h-5 flex justify-center gap-1"><div className="w-1.5 bg-white h-full"/><div className="w-1.5 bg-white h-full"/></div> : <Play className="w-5 h-5" />}
              </button>
              <button><Volume2 className="w-5 h-5" /></button>
            </div>
            <div className="flex gap-4">
              <button><Settings className="w-5 h-5" /></button>
              <button><Maximize className="w-5 h-5" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Bottom Panel */}
      <div className="h-48 bg-card border-t border-border/50 p-4">
        <h4 className="text-sm font-medium mb-3">Up Next</h4>
        <div className="flex gap-3 overflow-x-auto snap-x hide-scrollbar">
          {[1,2,3].map(i => (
            <div key={i} className="shrink-0 w-32 snap-start">
              <div className="aspect-video bg-card-hover rounded-md mb-2 overflow-hidden relative">
                <img src={`https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=200&q=80`} className="object-cover w-full h-full" />
              </div>
              <p className="text-xs font-medium truncate">Interstellar</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
