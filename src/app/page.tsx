'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useWarehouseStore } from '@/lib/store/useWarehouseStore';
import { ManagerDashboard } from '@/components/dashboard/ManagerDashboard';
import { SupervisorDashboard } from '@/components/dashboard/SupervisorDashboard';
import { PickerDashboard } from '@/components/dashboard/PickerDashboard';
import { WorkerDashboard } from '@/components/dashboard/WorkerDashboard';

// Dynamically import 3D background canvas
const BackgroundCanvas3D = dynamic(
  () => import('@/components/3d/BackgroundCanvas3D').then((mod) => mod.BackgroundCanvas3D),
  { ssr: false }
);

export default function OperationalDashboardPage() {
  const { userRole } = useWarehouseStore();

  return (
    <div className="min-h-full p-6 relative">
      {/* Ambient 3D Geometric Node Background */}
      <BackgroundCanvas3D />

      {/* Role-Based Operational Dashboard View */}
      <div className="relative z-10">
        {userRole === 'MANAGER' && <ManagerDashboard />}
        {userRole === 'SUPERVISOR' && <SupervisorDashboard />}
        {userRole === 'PICKER' && <PickerDashboard />}
        {userRole === 'WORKER' && <WorkerDashboard />}
      </div>
    </div>
  );
}
