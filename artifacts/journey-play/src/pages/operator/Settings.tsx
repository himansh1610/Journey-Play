import React from 'react';
import { Save, User, Building, CreditCard, Users, Link as LinkIcon, Bell, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';

export default function OperatorSettings() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your operator account and preferences.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-card/50 border border-border/50 mb-6 flex-wrap h-auto">
          <TabsTrigger value="profile"><User className="w-4 h-4 mr-2" /> Profile</TabsTrigger>
          <TabsTrigger value="branding"><Building className="w-4 h-4 mr-2" /> Branding</TabsTrigger>
          <TabsTrigger value="billing"><CreditCard className="w-4 h-4 mr-2" /> Plan & Billing</TabsTrigger>
          <TabsTrigger value="team"><Users className="w-4 h-4 mr-2" /> Team</TabsTrigger>
          <TabsTrigger value="integrations"><LinkIcon className="w-4 h-4 mr-2" /> Integrations</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="w-4 h-4 mr-2" /> Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Operator Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><label className="text-sm font-medium">Company Name</label><Input defaultValue="Sharma Travels" className="bg-background/50" /></div>
                <div className="space-y-2"><label className="text-sm font-medium">GSTIN</label><Input defaultValue="23AABCT1234D1Z5" className="bg-background/50" /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Email</label><Input defaultValue="admin@sharmatravels.in" className="bg-background/50" /></div>
                <div className="space-y-2"><label className="text-sm font-medium">Phone</label><Input defaultValue="+91 9876543210" className="bg-background/50" /></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="branding" className="space-y-6">
          <Card className="bg-card/50 border-border/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-6 text-center">
              <Lock className="w-8 h-8 text-muted-foreground mb-4" />
              <h3 className="text-lg font-bold mb-2">Enterprise Feature</h3>
              <p className="text-sm text-muted-foreground mb-4">Custom branding on traveler apps requires an Enterprise plan.</p>
              <Button variant="outline" className="border-primary/50 text-primary">Upgrade Plan</Button>
            </div>
            <CardContent className="p-6 opacity-50 blur-sm pointer-events-none">
              <div className="space-y-4">
                <div className="space-y-2"><label className="text-sm font-medium">Primary Color</label><div className="flex gap-2"><div className="w-10 h-10 rounded bg-[#00D4FF]" /><Input defaultValue="#00D4FF" /></div></div>
                <div className="space-y-2"><label className="text-sm font-medium">Logo URL</label><Input defaultValue="https://..." /></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Current Plan: Growth</CardTitle>
              <CardDescription>₹12,999/month. Next billing cycle: Nov 1, 2024</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span>Routes Used</span><span>12 / 25</span></div>
                <Progress value={(12/25)*100} className="bg-card-hover" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span>Journeys This Month</span><span>842 / 1000</span></div>
                <Progress value={(842/1000)*100} className="bg-card-hover [&>div]:bg-amber-400" />
              </div>
              <Button variant="outline" className="w-full border-primary/50 text-primary hover:bg-primary/10">Manage Subscription</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team"><div className="text-muted-foreground p-4">Team management coming soon.</div></TabsContent>
        <TabsContent value="integrations"><div className="text-muted-foreground p-4">API keys coming soon.</div></TabsContent>
        <TabsContent value="notifications"><div className="text-muted-foreground p-4">Notification preferences coming soon.</div></TabsContent>
      </Tabs>
    </div>
  );
}
