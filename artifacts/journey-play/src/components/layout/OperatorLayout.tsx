import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Route as RouteIcon, Map, Ticket, BarChart3, Users, Settings, LogOut, Shield } from 'lucide-react';
import { useAuthStore } from '@/lib/store';
import { Button } from '@/components/ui/button';

export function OperatorLayout() {
  const location = useLocation();
  const { logout, role, login, user } = useAuthStore();

  const navigation = [
    { name: 'Dashboard', href: '/operator/dashboard', icon: LayoutDashboard },
    { name: 'Routes', href: '/operator/routes', icon: RouteIcon },
    { name: 'Journeys', href: '/operator/journeys', icon: Map },
    { name: 'Tickets', href: '/operator/tickets', icon: Ticket },
    { name: 'Analytics', href: '/operator/analytics', icon: BarChart3 },
    { name: 'Partners', href: '/operator/partners', icon: Users },
    { name: 'Settings', href: '/operator/settings', icon: Settings },
  ];

  const handleRoleSwitch = (newRole: any) => {
    login(newRole, { ...user, role: newRole }, 'mock-token');
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden text-foreground">
      {/* Sidebar */}
      <aside className="w-[260px] bg-card border-r border-border/50 flex flex-col z-20">
        <div className="h-16 flex items-center px-6 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary/20 border border-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <span className="font-serif font-bold tracking-tight">Operator Center</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-primary/10 text-primary font-medium' 
                    : 'text-muted-foreground hover:bg-card-hover hover:text-foreground'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-border/50">
          <div className="mb-4 text-xs text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Demo Mode</p>
            <div className="flex flex-col gap-1">
              <button onClick={() => handleRoleSwitch('admin')} className="text-left hover:text-primary transition-colors">Switch to Admin</button>
              <button onClick={() => handleRoleSwitch('business_owner')} className="text-left hover:text-primary transition-colors">Switch to Business</button>
              <button onClick={() => handleRoleSwitch('traveler')} className="text-left hover:text-primary transition-colors">Switch to Traveler</button>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-muted-foreground hover:text-foreground hover:bg-destructive/10 hover:text-destructive"
            onClick={logout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="relative z-10 p-8 min-h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
