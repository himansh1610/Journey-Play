import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Zap, Bus, Store, User } from 'lucide-react';
import { useAuthStore } from '@/lib/store';

const detailsSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Phone is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type DetailsForm = z.infer<typeof detailsSchema>;

type RoleType = 'operator_admin' | 'business_owner' | 'traveler';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<DetailsForm | null>(null);

  const form = useForm<DetailsForm>({
    resolver: zodResolver(detailsSchema),
    defaultValues: { name: '', email: '', phone: '', password: '' },
  });

  const onDetailsSubmit = (data: DetailsForm) => {
    setFormData(data);
    setStep(2);
  };

  const handleRoleSelect = (role: RoleType) => {
    if (formData) {
      login(role, { name: formData.name, email: formData.email, role }, 'token123');
      if (role === 'operator_admin') navigate('/operator/dashboard');
      else if (role === 'business_owner') navigate('/business/dashboard');
      else navigate('/journey/home');
    }
  };

  const roles: { id: RoleType; title: string; desc: string; icon: React.ElementType }[] = [
    { id: 'operator_admin', title: 'Travel Operator', desc: 'Manage fleet, issue tickets, provide OTT content.', icon: Bus },
    { id: 'business_owner', title: 'Local Business', desc: 'Advertise to travelers passing through your area.', icon: Store },
    { id: 'traveler', title: 'Traveler', desc: 'Enjoy entertainment and discover local offers.', icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <header className="absolute top-0 left-0 right-0 p-8 z-20">
        <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground w-max transition-colors">
          <div className="w-8 h-8 rounded bg-primary/20 border border-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary" />
          </div>
          <span className="font-serif font-bold text-lg tracking-tight">JourneyPlay</span>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center p-6 relative z-10">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full max-w-md bg-card/80 backdrop-blur-md border border-border p-8 rounded-2xl shadow-xl"
            >
              <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
              <p className="text-muted-foreground mb-8">Join the future of travel entertainment.</p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onDetailsSubmit)} className="space-y-4">
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="John Doe" {...field} className="bg-background/50" /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="you@example.com" {...field} className="bg-background/50" /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem><FormLabel>Phone</FormLabel><FormControl><Input placeholder="+91 9876543210" {...field} className="bg-background/50" /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="password" render={({ field }) => (
                    <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} className="bg-background/50" /></FormControl><FormMessage /></FormItem>
                  )} />
                  <Button type="submit" className="w-full h-12 text-base mt-4 shadow-[var(--glow-cyan)]">Continue</Button>
                </form>
              </Form>

              <div className="text-center text-sm text-muted-foreground mt-6">
                Already have an account? <Link to="/auth/login" className="text-primary hover:underline font-medium">Log in</Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="w-full max-w-4xl"
            >
              <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-bold mb-4">Choose Your Role</h1>
                <p className="text-xl text-muted-foreground">How will you be using JourneyPlay?</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {roles.map((r) => (
                  <CardButton key={r.id} {...r} onClick={() => handleRoleSelect(r.id)} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function CardButton({ title, desc, icon: Icon, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="group relative p-8 rounded-2xl bg-card border border-border text-left transition-all hover:border-primary hover:shadow-[var(--glow-cyan)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-12 h-12 rounded-xl bg-card-hover border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </button>
  );
}
