import React from 'react';
import { motion } from 'framer-motion';
import { Check, Shield, Map, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "₹4,999",
      period: "/mo",
      desc: "Perfect for small fleet operators getting started.",
      features: ["Up to 5 Routes", "100 Journeys/mo", "Basic Analytics", "Standard Content Package", "Email Support"],
      button: "Start Free Trial",
      icon: Map
    },
    {
      name: "Growth",
      price: "₹12,999",
      period: "/mo",
      desc: "For regional operators scaling their entertainment.",
      features: ["Up to 25 Routes", "1,000 Journeys/mo", "Advanced Analytics & Heatmaps", "Premium OTT Content", "Priority Support", "Custom Branding"],
      button: "Upgrade to Growth",
      icon: IndianRupee,
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      desc: "Mission control for national travel networks.",
      features: ["Unlimited Routes", "Unlimited Journeys", "Full API Access", "Dedicated Account Manager", "White-label Traveler App", "Hardware Integration"],
      button: "Contact Sales",
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <Link to="/" className="text-primary hover:underline text-sm font-medium mb-8 inline-block">← Back to Home</Link>
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Transparent Pricing for Operators</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your fleet. Upgrade as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-8 rounded-2xl bg-card border ${tier.popular ? 'border-primary shadow-[var(--glow-cyan)] scale-105 z-10' : 'border-border'}`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              <tier.icon className={`w-10 h-10 mb-6 ${tier.popular ? 'text-primary' : 'text-muted-foreground'}`} />
              <h3 className="text-2xl font-bold font-serif mb-2">{tier.name}</h3>
              <p className="text-sm text-muted-foreground mb-6">{tier.desc}</p>
              <div className="mb-8">
                <span className="text-4xl font-bold font-mono">{tier.price}</span>
                <span className="text-muted-foreground">{tier.period}</span>
              </div>
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className={`w-full ${tier.popular ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-card-hover text-foreground hover:bg-card-hover/80'}`}>
                {tier.button}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
