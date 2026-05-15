import React, { useState } from 'react';
import { MapPin, Navigation, Star, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const CATEGORIES = ['Food', 'Hotels', 'Attractions', 'Medical', 'Fuel'];

const MOCK_PLACES = [
  { id: 1, name: 'Highway Kings Dhaba', category: 'Food', rating: 4.5, distance: '2.4 km', time: '5 mins away', sponsored: true },
  { id: 2, name: 'City Center Mall', category: 'Attractions', rating: 4.2, distance: '5.1 km', time: '12 mins away', sponsored: false },
  { id: 3, name: 'Apollo Pharmacy', category: 'Medical', rating: 4.8, distance: '1.2 km', time: '2 mins away', sponsored: false },
];

export default function TravelerNearby() {
  const [activeCat, setActiveCat] = useState('Food');

  return (
    <div className="flex flex-col min-h-full bg-background">
      <div className="p-4 border-b border-border/50 sticky top-0 z-40 bg-background/80 backdrop-blur">
        <h1 className="text-2xl font-serif font-bold mb-4">Nearby Discoveries</h1>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-4 px-4 snap-x">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 snap-start px-4 py-1.5 rounded-full text-sm font-medium transition-colors border ${
                activeCat === cat 
                  ? 'bg-amber-500 text-white border-amber-500' 
                  : 'bg-card-hover text-muted-foreground border-border/50 hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="h-64 bg-card-hover border-b border-border/50 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/30 via-transparent to-transparent" />
        <MapPin className="w-8 h-8 text-amber-500/50 mb-2" />
        <span className="text-muted-foreground font-mono text-sm absolute bottom-4">LIVE MAP VIEW</span>
        
        {/* Fake Route Line */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 50 Q 25 20, 50 50 T 100 50" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.5" strokeDasharray="2 2" className="opacity-50" />
          <circle cx="50" cy="50" r="1.5" fill="var(--accent-cyan)" />
        </svg>
      </div>

      <div className="p-4 space-y-4">
        {MOCK_PLACES.map((place) => (
          <Card key={place.id} className={`bg-card/50 border ${place.sponsored ? 'border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]' : 'border-border/50'}`}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground">{place.name}</h3>
                    {place.sponsored && <Badge variant="secondary" className="bg-amber-500/10 text-amber-500 text-[10px] px-1.5 py-0">Ad</Badge>}
                  </div>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    <span className="flex items-center"><Star className="w-3 h-3 text-amber-400 mr-0.5 fill-amber-400" /> {place.rating}</span>
                    <span>•</span>
                    <span>{place.category}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
                  <span className="flex items-center text-primary"><MapPin className="w-3 h-3 mr-1" /> {place.distance}</span>
                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {place.time}</span>
                </div>
                <Button size="sm" variant={place.sponsored ? 'default' : 'secondary'} className={place.sponsored ? 'bg-amber-500 text-white hover:bg-amber-600' : ''}>
                  <Navigation className="w-3 h-3 mr-1" /> Directions
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
