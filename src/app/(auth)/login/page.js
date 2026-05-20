"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  KeyRound,
  Lock,
  Shield,
  ShieldCheck,
  TriangleAlert,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { APP_NAME, APP_ORG } from "@/constants/nav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ClassificationBanner } from "@/components/app-shell/ClassificationBanner";
import { AppMark } from "@/components/app-shell/AppMark";
import { GovFooter } from "@/components/gov/GovFooter";
import { cn } from "@/lib/utils";

const POLICY_ITEMS = [
  "Multi-factor authentication is mandatory for all officer sessions.",
  "Search queries, exports, and record modifications are centrally audited.",
  "Access is permitted only from approved government network endpoints.",
];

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
    <div className="min-h-dvh flex flex-col bg-theme text-theme">
      <ClassificationBanner />

      <header className="shrink-0 border-b border-muted bg-card">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
          <AppMark tone="theme" />
          <ThemeToggle className="h-9 w-9 border border-muted bg-surface text-muted hover:text-theme hover-theme" />
        </div>
      </header>

      <main className="flex flex-1 flex-col lg:flex-row min-h-0">
        <section className="login-brand-panel hidden lg:flex lg:w-[46%] xl:w-1/2 flex-col border-r border-muted">
          <div className="flex flex-1 flex-col justify-center px-10 xl:px-14 py-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted">
              {APP_ORG}
            </p>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-theme leading-snug xl:text-[1.65rem]">
              {APP_NAME}
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Secure workstation entry for intelligence lead registration, operational
              triage, and restricted case reporting within the Special Cell command
              environment.
            </p>

            <ul className="mt-8 space-y-3">
              {POLICY_ITEMS.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-theme mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-3 max-w-md">
              <div className="rounded-lg border border-muted bg-card/80 px-3 py-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Registry status
                </div>
                <div className="mt-1 text-sm font-medium text-success">Operational</div>
              </div>
              <div className="rounded-lg border border-muted bg-card/80 px-3 py-2.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Audit trail
                </div>
                <div className="mt-1 text-sm font-medium text-theme">Active</div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 lg:py-10">
          <div className="w-full max-w-[420px]">
            <div className="mb-6 text-center lg:hidden">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-lg icon-brand">
                <Shield className="h-5 w-5" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {APP_ORG}
              </p>
              <h2 className="mt-1 text-lg font-semibold text-theme">Officer sign-in</h2>
            </div>

            {showSessionWarn ? (
              <div
                className={cn(
                  "mb-5 rounded-lg border border-muted bg-surface px-3 py-2.5",
                  "flex gap-2.5 lg:hidden"
                )}
              >
                <TriangleAlert className="h-4 w-4 shrink-0 text-warning mt-0.5" />
                <div className="min-w-0 text-xs text-muted leading-relaxed">
                  <span className="font-medium text-theme">Session policy: </span>
                  inactive sessions terminate automatically. Approved networks only.{" "}
                  <button
                    type="button"
                    className="text-theme underline underline-offset-2"
                    onClick={() => setShowSessionWarn(false)}
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ) : null}

            <div className="rounded-lg border border-muted bg-card shadow-gov overflow-hidden">
              <div className="border-b border-muted bg-surface px-4 py-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Secure authentication
                </span>
                <span className="rounded border border-muted bg-theme px-1.5 py-0.5 font-mono text-xs text-muted">
                  PORTAL-01
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                <div>
                  <h3 className="text-base font-semibold text-theme">Sign in to IILMS</h3>
                  <p className="mt-1 text-sm text-muted">
                    Use your issued Officer ID and departmental network credentials.
                  </p>
                </div>

                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (canSubmit) setShowMfa(true);
                  }}
                >
                  <div className="space-y-2">
                    <Label className="text-muted text-xs font-semibold uppercase tracking-wider" htmlFor="officerId">
                      Officer ID
                    </Label>
                    <div className="relative">
                      <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted pointer-events-none" />
                      <Input
                        id="officerId"
                        value={officerId}
                        onChange={(e) => setOfficerId(e.target.value)}
                        className="h-10 pl-9 bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                        placeholder="DP-SC-0217"
                        autoComplete="username"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Label className="text-muted text-xs font-semibold uppercase tracking-wider" htmlFor="password">
                        Password
                      </Label>
                      <span className="text-xs text-muted">Network credential</span>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted pointer-events-none" />
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-10 pl-9 bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                        placeholder="Enter password"
                        autoComplete="current-password"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="btn-primary h-10 w-full"
                    disabled={!canSubmit}
                  >
                    <KeyRound className="h-4 w-4" />
                    Continue to verification
                  </Button>
                </form>

                <p className="text-center text-xs text-muted leading-relaxed border-t border-muted pt-4">
                  By continuing you acknowledge monitoring under the Official Secrets Act
                  and departmental IT security policy.
                </p>
              </div>
            </div>

            {showSessionWarn ? (
              <div className="mt-4 hidden lg:flex gap-2.5 rounded-lg border border-muted bg-surface px-3 py-2.5">
                <TriangleAlert className="h-4 w-4 shrink-0 text-warning mt-0.5" />
                <p className="text-xs text-muted leading-relaxed">
                  <span className="font-medium text-theme">Session policy: </span>
                  inactive sessions terminate automatically.{" "}
                  <button
                    type="button"
                    className="text-theme underline underline-offset-2"
                    onClick={() => setShowSessionWarn(false)}
                  >
                    Dismiss
                  </button>
                </p>
              </div>
            ) : null}

            <p className="mt-6 text-center text-xs text-muted">
              Need access? Contact Special Cell IT desk —{" "}
              <span className="font-mono text-theme/80">itdesk-sc@delhipolice.gov.in</span>
            </p>
          </div>
        </section>
      </main>

      <GovFooter />

      <Dialog open={showMfa} onOpenChange={setShowMfa}>
        <DialogContent className="sm:max-w-md bg-card border-muted text-theme gap-0 p-0 overflow-hidden">
          <div className="border-b border-muted bg-surface px-5 py-3">
            <DialogHeader className="text-left gap-1">
              <DialogTitle className="text-theme">Multi-factor verification</DialogTitle>
              <DialogDescription className="text-muted text-sm">
                Step 2 of 2 — authenticate with your issued device
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="px-5 py-5 space-y-4">
            <div className="rounded-lg border border-muted bg-surface px-3 py-2.5 text-sm text-muted">
              Officer <span className="font-mono font-medium text-theme">{officerId}</span>
            </div>
            <div className="space-y-2">
              <Label className="text-muted text-xs font-semibold uppercase tracking-wider" htmlFor="mfa">
                6-digit MFA code
              </Label>
              <Input
                id="mfa"
                inputMode="numeric"
                value={mfa}
                onChange={(e) =>
                  setMfa(e.target.value.replace(/[^\d]/g, "").slice(0, 6))
                }
                className="h-11 text-center font-mono text-lg tracking-[0.35em] bg-surface border-muted text-theme placeholder:text-muted focus-visible:ring-theme"
                placeholder="000000"
                maxLength={6}
              />
            </div>
          </div>
          <DialogFooter className="border-t border-muted bg-surface/50 px-5 py-4 gap-2 sm:gap-2">
            <Button
              type="button"
              variant="outline"
              className="border-muted bg-card text-theme hover-theme"
              onClick={() => setShowMfa(false)}
            >
              Cancel
            </Button>
            <Button
              className="btn-primary"
              disabled={mfa.trim().length !== 6}
              onClick={() => router.push("/dashboard")}
            >
              Verify & enter console
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
