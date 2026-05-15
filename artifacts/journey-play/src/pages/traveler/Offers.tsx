import React from 'react';
import { Tag, ExternalLink, Scissors } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const MOCK_OFFERS = [
  { id: 1, brand: 'McDonalds', title: '20% OFF on Family Meals', desc: 'Show this code at the upcoming highway outlet.', code: 'MAC20', category: 'Food' },
  { id: 2, title: 'Free Coffee with any Sandwich', brand: 'Starbucks', desc: 'Valid at the next rest stop.', code: 'SBUXFREE', category: 'Food' },
  { id: 3, title: 'Flat ₹500 OFF on Room Booking', brand: 'Oyo Rooms', desc: 'Book for your destination city now.', code: 'OYO500', category: 'Stay' },
  { id: 4, title: '10% Cashback on Souvenirs', brand: 'Local Crafts', desc: 'Exclusive for JourneyPlay travelers.', code: 'CRAFT10', category: 'Shopping' },
];

export default function TravelerOffers() {
  const [revealed, setRevealed] = React.useState<Record<number, boolean>>({});

  const toggleReveal = (id: number) => {
    setRevealed(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div className="p-4 space-y-6 bg-background min-h-full">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold">Exclusive Offers</h1>
        <Tag className="w-6 h-6 text-pink-400" />
      </div>
      <p className="text-muted-foreground text-sm">Special discounts curated for your journey.</p>

      <div className="space-y-4">
        {MOCK_OFFERS.map((offer) => (
          <Card key={offer.id} className="bg-gradient-to-r from-card to-card-hover border-border/50 relative overflow-hidden">
            {/* Dashed tear line */}
            <div className="absolute top-0 bottom-0 left-20 border-l-2 border-dashed border-border/50 flex flex-col justify-between py-2">
              <div className="w-4 h-4 rounded-full bg-background -ml-2 -mt-4 shadow-inner" />
              <Scissors className="w-4 h-4 text-muted-foreground/30 -ml-2 rotate-90" />
              <div className="w-4 h-4 rounded-full bg-background -ml-2 -mb-4 shadow-inner" />
            </div>

            <CardContent className="p-0 flex h-32">
              {/* Left brand area */}
              <div className="w-20 flex flex-col items-center justify-center p-2 bg-pink-500/5 border-r border-dashed border-border/50">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
                  <span className="text-black font-bold text-[10px] text-center leading-tight px-1">{offer.brand}</span>
                </div>
              </div>
              
              {/* Right content area */}
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm text-foreground line-clamp-1">{offer.title}</h3>
                    <Badge variant="outline" className="bg-background text-[10px] ml-2 shrink-0">{offer.category}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{offer.desc}</p>
                </div>
                
                <div className="mt-2">
                  {revealed[offer.id] ? (
                    <div className="flex items-center justify-between bg-background border border-pink-500/30 rounded-md px-3 py-1.5">
                      <span className="font-mono text-pink-400 font-bold tracking-widest">{offer.code}</span>
                      <Button variant="ghost" size="sm" className="h-6 text-xs text-muted-foreground hover:text-foreground">Copy</Button>
                    </div>
                  ) : (
                    <Button 
                      size="sm" 
                      onClick={() => toggleReveal(offer.id)}
                      className="w-full h-8 text-xs bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 border border-pink-500/20"
                    >
                      Reveal Code
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
