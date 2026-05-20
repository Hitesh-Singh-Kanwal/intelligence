"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Shield, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { APP_NAME, APP_ORG } from "@/constants/nav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ClassificationBanner } from "@/components/app-shell/ClassificationBanner";

export default function LoginPage() {
  const router = useRouter();
  const [officerId, setOfficerId] = useState("DP-SC-0217");
  const [password, setPassword] = useState("");
  const [mfa, setMfa] = useState("");
  const [showMfa, setShowMfa] = useState(false);
  const [showSessionWarn, setShowSessionWarn] = useState(true);

  const canSubmit = useMemo(
    () => officerId.trim().length >= 6 && password.trim().length >= 6,
    [officerId, password]
  );

  return (
    <div className="min-h-dvh bg-theme text-theme relative overflow-hidden flex flex-col">
      <ClassificationBanner />
      <div className="absolute inset-0 bg-tactical-grid opacity-20 pointer-events-none" />
      <div className="absolute top-14 right-4 z-20">
        <ThemeToggle className="text-muted hover:text-theme hover-theme border border-muted bg-surface" />
      </div>

      <div className="relative mx-auto flex flex-1 w-full max-w-6xl items-center px-4 py-10">
        <div className="grid w-full grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="hidden lg:flex flex-col justify-center">
            <div className="flex items-center gap-2 text-muted">
              <Shield className="h-5 w-5 text-theme" />
              <div className="text-sm font-semibold tracking-tight text-theme">
                {APP_ORG}
              </div>
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight text-theme leading-snug">
              {APP_NAME}
            </div>
            <p className="mt-4 text-sm text-muted max-w-xl leading-relaxed">
              Secure access portal for intelligence lead registration, case
              triage, and operational reporting. Unauthorized access is prohibited
              and subject to departmental action.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-muted max-w-md">
              <li className="flex gap-2">
                <span className="text-warning font-bold">•</span>
                Multi-factor authentication required for all sessions
              </li>
              <li className="flex gap-2">
                <span className="text-warning font-bold">•</span>
                All queries and exports are logged to central audit
              </li>
              <li className="flex gap-2">
                <span className="text-warning font-bold">•</span>
                Use only on approved government networks
              </li>
            </ul>
            {showSessionWarn ? (
              <div className="mt-6">
                <Alert className="bg-surface border-muted">
                  <TriangleAlert className="h-4 w-4 text-warning" />
                  <AlertTitle className="text-theme">
                    Session policy notice
                  </AlertTitle>
                  <AlertDescription className="text-muted">
                    Inactive sessions are automatically terminated. Use approved
                    networks only.{" "}
                    <button
                      className="text-theme underline underline-offset-4"
                      onClick={() => setShowSessionWarn(false)}
                      type="button"
                    >
                      Dismiss
                    </button>
                  </AlertDescription>
                </Alert>
              </div>
            ) : null}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex items-center justify-center"
          >
            <Card className="w-full max-w-md bg-card border-muted shadow-gov overflow-hidden rounded-lg panel-accent">
              <div className="border-b border-muted bg-surface/80 px-4 py-2 text-xs uppercase tracking-wider text-muted">
                Officer authentication
              </div>
              <CardHeader className="space-y-2 pt-5">
                <CardTitle className="text-theme text-lg">Sign in to IILMS</CardTitle>
                <div className="text-sm text-muted">
                  Enter your issued Officer ID and network password.
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-muted" htmlFor="officerId">
                    Officer ID
                  </Label>
                  <Input
                    id="officerId"
                    value={officerId}
                    onChange={(e) => setOfficerId(e.target.value)}
                    className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                    placeholder="e.g., DP-SC-0217"
                    autoComplete="username"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-muted" htmlFor="password">
                    Password
                  </Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                    placeholder="••••••••"
                    autoComplete="current-password"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Button
                    type="button"
                    className="btn-primary"
                    disabled={!canSubmit}
                    onClick={() => setShowMfa(true)}
                  >
                    Continue
                  </Button>
                  <div className="text-xs text-muted">
                    Authorized use only • Audit enabled
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      <Dialog open={showMfa} onOpenChange={setShowMfa}>
        <DialogContent className="bg-card border-muted text-theme">
          <DialogHeader>
            <DialogTitle>Multi-factor verification</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-sm text-muted">
              Enter the 6-digit code from your approved authenticator.
            </div>
            <div className="space-y-2">
              <Label className="text-muted" htmlFor="mfa">
                MFA code
              </Label>
              <Input
                id="mfa"
                inputMode="numeric"
                value={mfa}
                onChange={(e) => setMfa(e.target.value.replace(/[^\d]/g, "").slice(0, 6))}
                className="bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                placeholder="000000"
              />
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                className="border-muted bg-surface text-theme hover-theme"
                onClick={() => setShowMfa(false)}
              >
                Cancel
              </Button>
              <Button
                className="btn-primary"
                disabled={mfa.trim().length !== 6}
                onClick={() => router.push("/dashboard")}
              >
                Verify & continue
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

