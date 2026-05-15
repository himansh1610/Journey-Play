import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Ticket, Video, MapPin, Zap, Shield, BarChart3 } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary/20 border border-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary" />
            </div>
            <span className="font-serif font-bold text-lg tracking-tight">JourneyPlay</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link to="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
            <Link to="/demo" className="hover:text-primary transition-colors">Demo</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/auth/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Log In</Button>
            </Link>
            <Link to="/auth/register">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[var(--glow-cyan)]">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="container mx-auto px-6 text-center relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
              Turn Every Journey Into an <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Experience</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              The futuristic command center for India's travel operators. Issue QR tickets, deliver premium OTT content to travelers, and unlock local business advertising.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/auth/register">
                <Button size="lg" className="h-12 px-8 text-base bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
                  For Operators <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/auth/register">
                <Button size="lg" variant="outline" className="h-12 px-8 text-base border-primary/30 hover:bg-primary/10">
                  For Businesses
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-6 mt-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "India's Travel Market", value: "₹1.5T+" },
              { label: "Annual Passengers", value: "50Cr+" },
              { label: "Engagement Rate", value: "85%" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border text-center"
              >
                <div className="text-4xl font-serif font-bold text-primary mb-2 shadow-[var(--glow-cyan)]">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-6 mt-32" id="features">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Mission Control for Travel</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Everything you need to operate a modern travel experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Ticket, title: "QR Ticketing", desc: "Issue secure, scannable QR tickets that grant access to your onboard network." },
              { icon: Video, title: "OTT Content", desc: "Deliver movies, music, and news directly to travelers' devices with zero buffering." },
              { icon: MapPin, title: "Local Discovery", desc: "Show nearby restaurants, hotels, and attractions along the route in real-time." },
              { icon: BarChart3, title: "Deep Analytics", desc: "Track engagement, content preferences, and revenue across your entire fleet." },
              { icon: Shield, title: "Secure Network", desc: "Enterprise-grade security ensuring only verified passengers access the system." },
              { icon: Zap, title: "Fast Integration", desc: "Deploy to your fleet in days, not months, with our plug-and-play hardware." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <f.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
