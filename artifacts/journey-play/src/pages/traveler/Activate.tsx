import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MapPin, Scan, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Activate() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'scanning' | 'verifying' | 'success'>('scanning');

  useEffect(() => {
    // Mock the activation flow
    const timer1 = setTimeout(() => setStatus('verifying'), 1500);
    const timer2 = setTimeout(() => setStatus('success'), 3500);
    const timer3 = setTimeout(() => navigate('/journey/home'), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-6">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center space-y-8 w-full max-w-xs"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-3xl font-serif font-bold tracking-tight">
          Journey<span className="text-primary">Play</span>
        </div>

        <div className="relative w-48 h-48 flex items-center justify-center">
          {status === 'scanning' && (
            <motion.div 
              className="absolute inset-0 border-2 border-primary rounded-2xl"
              animate={{ 
                boxShadow: ['0 0 0 rgba(0,212,255,0)', '0 0 20px rgba(0,212,255,0.5)', '0 0 0 rgba(0,212,255,0)'],
                borderColor: ['rgba(0,212,255,0.2)', 'rgba(0,212,255,1)', 'rgba(0,212,255,0.2)']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl" />
              <motion.div 
                className="w-full h-1 bg-primary/50 absolute left-0 shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 3, ease: "linear", repeat: Infinity }}
              />
            </motion.div>
          )}

          {status === 'verifying' && (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full"
            />
          )}

          {status === 'success' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center"
            >
              <CheckCircle2 className="w-12 h-12 text-green-400" />
            </motion.div>
          )}
        </div>

        <div className="space-y-2 h-16">
          {status === 'scanning' && <p className="text-muted-foreground">Align QR code within frame</p>}
          {status === 'verifying' && <p className="text-primary font-medium">Verifying journey token...</p>}
          {status === 'success' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
              <p className="text-green-400 font-bold">Access Granted!</p>
              <p className="text-xs text-muted-foreground">Preparing your experience...</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
