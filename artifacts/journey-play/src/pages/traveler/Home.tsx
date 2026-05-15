import React from 'react';
import { motion } from 'framer-motion';
import { Play, MapPin, Tag, Info, Zap, Clock, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const MOVIES = [
  { id: 1, title: 'Inception', type: 'Movie', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80' },
  { id: 2, title: 'Planet Earth', type: 'Doc', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80' },
  { id: 3, title: 'City Lights', type: 'Series', img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80' },
];

export default function TravelerHome() {
  return (
    <div className="flex flex-col min-h-full">
      {/* Header Context Pill */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md p-4 pb-2">
        <div className="bg-card-hover border border-border/50 rounded-full px-4 py-2 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span>🚌</span>
            <span className="font-medium">Bhopal <span className="text-muted-foreground mx-1">→</span> Mumbai</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>Seat 12A</span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-green-400 flex items-center"><ShieldCheck className="w-3 h-3 mr-1" /> Verified</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Welcome & Progress */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="bg-gradient-to-br from-primary/20 to-purple-500/20 border-primary/30 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Zap className="w-24 h-24" /></div>
            <CardContent className="p-6 relative z-10">
              <h2 className="text-2xl font-serif font-bold text-white mb-1">Welcome aboard!</h2>
              <p className="text-sm text-white/80 mb-6">Enjoy free high-speed entertainment.</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-white flex items-center gap-1"><Clock className="w-3 h-3" /> Free Minutes</span>
                  <span className="text-primary">45 / 60 min</span>
                </div>
                <Progress value={75} className="h-2 bg-black/40 [&>div]:bg-primary" />
              </div>
              
              <Button size="sm" className="w-full mt-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur">
                Unlock Unlimited Access — ₹49
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Access Grid */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Watch', icon: Play, color: 'text-cyan-400', bg: 'bg-cyan-500/10', to: '/journey/content' },
            { label: 'Nearby', icon: MapPin, color: 'text-amber-400', bg: 'bg-amber-500/10', to: '/journey/nearby' },
            { label: 'Offers', icon: Tag, color: 'text-pink-400', bg: 'bg-pink-500/10', to: '/journey/offers' },
            { label: 'Journey Info', icon: Info, color: 'text-purple-400', bg: 'bg-purple-500/10', to: '#' },
          ].map((item, i) => (
            <Link key={i} to={item.to}>
              <Card className="bg-card/50 border-border/50 hover:bg-card-hover transition-colors">
                <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2">
                  <div className={`p-3 rounded-full ${item.bg}`}>
                    <item.icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Trending Content Carousel */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-serif font-bold text-lg">Trending on this route</h3>
            <Link to="/journey/content" className="text-xs text-primary hover:underline">View All</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar -mx-4 px-4">
            {MOVIES.map((movie) => (
              <Link key={movie.id} to="/journey/player" className="shrink-0 w-[140px] snap-center group">
                <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-2">
                  <img src={movie.img} alt={movie.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="text-xs text-white/70">{movie.type}</div>
                    <div className="font-medium text-white truncate">{movie.title}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
