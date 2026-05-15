import React, { useState } from 'react';
import { Play, Filter } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const CATEGORIES = ['All', 'Movies', 'Series', 'Music', 'News', 'Regional', 'Kids'];
const LANGUAGES = ['Hindi', 'English', 'Marathi', 'Gujarati', 'Tamil'];

const MOCK_CONTENT = [
  { id: 1, title: 'Inception', category: 'Movies', lang: 'English', isFree: false, price: '₹19', img: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80' },
  { id: 2, title: 'Planet Earth', category: 'Series', lang: 'English', isFree: true, price: 'Free', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80' },
  { id: 3, title: 'Bollywood Top 50', category: 'Music', lang: 'Hindi', isFree: true, price: 'Free', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80' },
  { id: 4, title: 'City Lights', category: 'Movies', lang: 'Hindi', isFree: false, price: '₹29', img: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80' },
  { id: 5, title: 'Daily News', category: 'News', lang: 'Hindi', isFree: true, price: 'Free', img: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=400&q=80' },
  { id: 6, title: 'Regional Hits', category: 'Regional', lang: 'Marathi', isFree: true, price: 'Free', img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80' },
];

export default function TravelerContent() {
  const [activeCat, setActiveCat] = useState('All');
  const [activeLang, setActiveLang] = useState('Hindi');

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold">Entertainment</h1>
      </div>

      <div className="space-y-4">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4 snap-x">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 snap-start px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                activeCat === cat 
                  ? 'bg-primary text-primary-foreground border-primary' 
                  : 'bg-card-hover text-muted-foreground border-border/50 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Languages */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4 snap-x">
          {LANGUAGES.map(lang => (
            <button
              key={lang}
              onClick={() => setActiveLang(lang)}
              className={`shrink-0 snap-start px-3 py-1 rounded-md text-xs transition-colors border ${
                activeLang === lang 
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' 
                  : 'bg-transparent text-muted-foreground border-border/50 border-dashed'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {MOCK_CONTENT.map((item) => (
          <Link key={item.id} to={item.isFree ? "/journey/player" : "/journey/upgrade"}>
            <Card className="bg-card/50 border-border/50 overflow-hidden group">
              <div className="relative aspect-[2/3]">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                <div className="absolute top-2 right-2">
                  <Badge variant={item.isFree ? "default" : "secondary"} className={
                    item.isFree ? "bg-green-500 text-white" : "bg-card/80 backdrop-blur text-primary border-primary/50"
                  }>
                    {item.price}
                  </Badge>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <div className="w-12 h-12 rounded-full bg-primary/80 backdrop-blur flex items-center justify-center text-white">
                    <Play className="w-6 h-6 ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 right-2">
                  <div className="text-[10px] text-white/70 mb-0.5">{item.category} • {item.lang}</div>
                  <div className="font-medium text-sm text-white leading-tight">{item.title}</div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
