"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsPage() {
  const [email, setEmail] = useState("officer0217@dp.gov.in");
  const [phone, setPhone] = useState("+91 98XXXXXX12");
  const [alerts, setAlerts] = useState(true);
  const [digest, setDigest] = useState("daily");
  const [autoLock, setAutoLock] = useState(true);

  return (
    <div className="contents">
      <PageHeader
        title="Settings"
        meta="ACCOUNT"
        subtitle="Profile, security, notifications, and session controls for your officer console."
        right={
          <Button className="btn-primary">Save changes</Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="bg-card border-muted xl:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-theme">Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-muted">Official email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-muted">Registered phone</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                />
              </div>
            </div>
            <div className="rounded-lg border border-muted bg-surface p-3 text-xs text-muted">
              Changes are visual only in this frontend build (no backend persistence).
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-muted">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-theme">Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-muted bg-surface p-3">
              <div className="min-w-0">
                <div className="text-sm font-medium text-theme">MFA enforced</div>
                <div className="mt-1 text-xs text-muted">Authenticator-based verification</div>
              </div>
              <div className="text-xs text-muted">Enabled</div>
            </div>
            <Button variant="outline" className="w-full border-muted bg-surface text-theme hover-theme">
              Rotate password
            </Button>
            <Button variant="outline" className="w-full border-muted bg-surface text-danger hover-theme">
              End all sessions
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="bg-card border-muted xl:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-theme">Notifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-muted bg-surface p-3">
              <div className="min-w-0">
                <div className="text-sm font-medium text-theme">Operational alerts</div>
                <div className="mt-1 text-xs text-muted">Flagged leads, escalations, and urgent events</div>
              </div>
              <Switch checked={alerts} onCheckedChange={setAlerts} />
            </div>
            <div className="space-y-2">
              <Label className="text-muted">Digest frequency</Label>
              <Select value={digest} onValueChange={setDigest}>
                <SelectTrigger className="bg-surface border-muted text-theme focus:ring-theme">
                  <SelectValue placeholder="Digest" />
                </SelectTrigger>
                <SelectContent className="bg-surface border-muted text-theme">
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="off">Off</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-muted">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-theme">Session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-muted bg-surface p-3">
              <div className="min-w-0">
                <div className="text-sm font-medium text-theme">Auto-lock</div>
                <div className="mt-1 text-xs text-muted">Lock console after inactivity</div>
              </div>
              <Switch checked={autoLock} onCheckedChange={setAutoLock} />
            </div>
            <div className="rounded-lg border border-muted bg-surface p-3 text-xs text-muted">
              Session policy UI is provided for presentation; enforcement requires backend integration.
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

