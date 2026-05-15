import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { useAuthStore } from '@/lib/store';

export default function Onboarding() {
  const navigate = useNavigate();
  const { role } = useAuthStore();
  const form = useForm();

  const onSubmit = () => {
    if (role === 'operator_admin') navigate('/operator/dashboard');
    else if (role === 'business_owner') navigate('/business/dashboard');
    else navigate('/journey/home');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg bg-card/80 backdrop-blur-md border border-border p-8 rounded-2xl relative z-10"
      >
        <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
        <p className="text-muted-foreground mb-8">Let's set up your {role === 'operator_admin' ? 'operator fleet' : 'business details'}.</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {role === 'operator_admin' && (
              <>
                <FormField control={form.control} name="company" render={({ field }) => (
                  <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="Sharma Travels" {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="type" render={({ field }) => (
                  <FormItem><FormLabel>Primary Fleet Type</FormLabel><FormControl><Input placeholder="Bus / Train / Tourism" {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
              </>
            )}
            
            {role === 'business_owner' && (
              <>
                <FormField control={form.control} name="business" render={({ field }) => (
                  <FormItem><FormLabel>Business Name</FormLabel><FormControl><Input placeholder="Highway Dhaba" {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
                <FormField control={form.control} name="category" render={({ field }) => (
                  <FormItem><FormLabel>Category</FormLabel><FormControl><Input placeholder="Restaurant / Hotel / Shop" {...field} className="bg-background/50" /></FormControl></FormItem>
                )} />
              </>
            )}

            <Button type="submit" className="w-full h-12 text-base mt-4 shadow-[var(--glow-cyan)]">Finish Setup</Button>
          </form>
        </Form>
      </motion.div>
    </div>
  );
}
