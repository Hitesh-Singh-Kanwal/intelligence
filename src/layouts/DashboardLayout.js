import { ClassificationBanner } from "@/components/app-shell/ClassificationBanner";
import { Sidebar } from "@/components/app-shell/Sidebar";
import { TopNav } from "@/components/app-shell/TopNav";
import { GovFooter } from "@/components/gov/GovFooter";
import { SystemStatusBar } from "@/components/gov/SystemStatusBar";

export function DashboardLayout({ breadcrumb, children }) {
  return (
    <div className="app-shell bg-theme text-theme flex flex-col">
      <ClassificationBanner />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <Sidebar />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
          <TopNav breadcrumb={breadcrumb} />
          <SystemStatusBar />
          <main className="flex-1 min-h-0 min-w-0 overflow-y-auto overscroll-contain px-4 py-4 md:px-5 md:py-5">
            <div className="page-stack mx-auto w-full max-w-[1600px]">{children}</div>
          </main>
          <GovFooter />
        </div>
      </div>
    </div>
  );
}
