import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <AppSidebar />
        <main className="scroll-touch flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 md:px-8 md:py-6 md:pb-6 max-md:pb-[calc(var(--tab-bar-height)+env(safe-area-inset-bottom,0px)+1rem)]">
          <div className="page-enter mx-auto w-full max-w-lg md:max-w-4xl">{children}</div>
        </main>
      </div>
      <MobileTabBar />
    </div>
  );
}
