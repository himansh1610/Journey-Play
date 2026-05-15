import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Save } from 'lucide-react';

export default function AdminSettings() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-serif font-bold text-foreground">System Settings</h1>
          <p className="text-muted-foreground mt-1">Platform-wide configurations and feature flags.</p>
        </div>
        <Button className="bg-primary text-primary-foreground shadow-[var(--glow-cyan)]">
          <Save className="w-4 h-4 mr-2" /> Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Commission & Payouts</CardTitle>
            <CardDescription>Global financial parameters.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Platform Fee (%)</label>
                <Input type="number" defaultValue="15" className="bg-background/50" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Ad Revenue Share (%)</label>
                <Input type="number" defaultValue="40" className="bg-background/50" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Feature Flags</CardTitle>
            <CardDescription>Enable or disable major platform features globally.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Require Ad Approval</h4>
                <p className="text-sm text-muted-foreground">All newly created ads must be manually approved by admins.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Enable UPI Payments</h4>
                <p className="text-sm text-muted-foreground">Allow travelers to purchase premium upgrades via UPI.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Maintenance Mode</h4>
                <p className="text-sm text-muted-foreground">Display a maintenance banner and restrict operator access.</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
