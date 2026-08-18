import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header/Header';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { CopilotDrawer } from '@/components/copilot/CopilotDrawer';
import { LiveEventStream } from '@/components/events/LiveEventStream';
import { AllocationModal } from '@/components/allocation/AllocationModal';
import { CommandPalette } from '@/components/modals/CommandPalette';
import { HackathonDemoOverlay } from '@/components/demo/HackathonDemoOverlay';
import { ToastContainer } from '@/components/common/ToastContainer';

export const metadata: Metadata = {
  title: 'SmartFulfill X | AI 3D Warehouse Command Center',
  description: 'AI-Powered 3D Warehouse Digital Twin & Intelligent Order Fulfillment Command Center',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-warehouse-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-brand-500 selection:text-white">
        <Header />

        <div className="flex-1 flex relative">
          <Sidebar />
          <main className="flex-1 flex flex-col min-w-0 bg-warehouse-950 overflow-hidden">
            <div className="flex-1 relative overflow-y-auto">
              {children}
            </div>
            <LiveEventStream />
          </main>
          <CopilotDrawer />
        </div>

        <AllocationModal />
        <CommandPalette />
        <HackathonDemoOverlay />
        <ToastContainer />
      </body>
    </html>
  );
}

