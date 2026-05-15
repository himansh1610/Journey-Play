import React from 'react';
import { ArrowLeft, Check, Zap, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const PACKAGES = [
  { id: '30min', name: 'Quick Watch', price: '₹19', duration: '30 Minutes', desc: 'Perfect for a short sitcom episode.', features: ['HD Quality', 'Ad-free viewing'] },
  { id: '2hr', name: 'Movie Buffer', price: '₹49', duration: '2 Hours', desc: 'Enough time for a blockbuster movie.', features: ['HD Quality', 'Ad-free viewing', 'Priority bandwidth'], popular: true },
  { id: 'full', name: 'Full Journey', price: '₹99', duration: 'Unlimited', desc: 'Binge-watch until you reach your destination.', features: ['4K Quality', 'Ad-free viewing', 'Highest bandwidth', 'VIP Support'] },
];

export default function TravelerUpgrade() {
  return (
    <div className="p-4 space-y-6 bg-background min-h-full pb-12">
      <div className="flex items-center gap-3 mb-6">
        <Link to="/journey/home" className="p-2 rounded-full hover:bg-card-hover text-muted-foreground">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-serif font-bold">Get Premium Access</h1>
      </div>

      <Card className="bg-card-hover border-border/50 border-dashed">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Current Free Balance</div>
              <div className="font-mono font-bold text-lg">15:00 <span className="text-xs font-sans text-muted-foreground font-normal">mins left</span></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold font-serif mb-2">Select a Package</h3>
        
        {PACKAGES.map((pkg) => (
          <Card key={pkg.id} className={`relative overflow-hidden transition-all ${pkg.popular ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(0,212,255,0.15)]' : 'border-border/50 bg-card/50'}`}>
            {pkg.popular && (
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Most Popular
              </div>
            )}
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-lg">{pkg.name}</h4>
                  <div className="text-sm text-muted-foreground">{pkg.duration}</div>
                </div>
                <div className="text-2xl font-bold font-mono text-primary">{pkg.price}</div>
              </div>
              <p className="text-xs text-muted-foreground mb-4">{pkg.desc}</p>
              
              <ul className="space-y-2 mb-6">
                {pkg.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                    <Check className="w-3 h-3 text-green-400 shrink-0" /> {feature}
                  </li>
                ))}
              </ul>

              <Button className={`w-full ${pkg.popular ? 'bg-primary text-primary-foreground' : 'bg-card-hover text-foreground hover:bg-card-hover/80'}`}>
                Purchase via UPI
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center pt-6 space-y-2">
        <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
          <Shield className="w-3 h-3" /> Secure local payment processing
        </div>
        <div className="text-xs text-muted-foreground/50">
          Powered by Razorpay
        </div>
      </div>
    </div>
  );
}
