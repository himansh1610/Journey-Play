import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, PlaySquare, MapPin, Tag, LogOut } from 'lucide-react';
import { useAuthStore } from '@/lib/store';

export function TravelerLayout() {
  const location = useLocation();
  const { logout, role, login, user } = useAuthStore();

  // Hide nav on player or activate screen
  const hideNav = location.pathname.includes('/player') || location.pathname.includes('/activate');

  const navigation = [
    { name: 'Home', href: '/journey/home', icon: Home },
    { name: 'Content', href: '/journey/content', icon: PlaySquare },
    { name: 'Nearby', href: '/journey/nearby', icon: MapPin },
    { name: 'Offers', href: '/journey/offers', icon: Tag },
  ];

  return (
    <div className="min-h-[100dvh] bg-background text-foreground flex justify-center">
      <div className="w-full max-w-[480px] bg-card relative shadow-2xl flex flex-col min-h-[100dvh] border-x border-border/50">
        
        <main className="flex-1 relative overflow-y-auto overflow-x-hidden pb-20">
          <Outlet />
        </main>

        {!hideNav && (
          <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-card/90 backdrop-blur-lg border-t border-border z-50 h-16 flex items-center justify-around px-4">
            {navigation.map((item) => {
              const isActive = location.pathname.startsWith(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'fill-primary/20' : ''}`} />
                  <span className="text-[10px] font-medium">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
