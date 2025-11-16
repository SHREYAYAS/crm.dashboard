// pages/index.js
import { useState, useEffect } from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

// --- NEW IMPORTS for Authentication ---
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/router';
// --- END NEW IMPORTS ---

// Import dashboard components
import Sidebar from '../components/Sidebar';
import KpiCard from '../components/KpiCard';
import TopDealsTable from '../components/TopDealsTable';

// Chart components should load only on the client to avoid SSR issues
const SalesChart = dynamic(() => import('../components/SalesChart'), { ssr: false });
const LeadSourceChart = dynamic(() => import('../components/LeadSourceChart'), { ssr: false });

// Import the icons we need
import {
  UsersIcon,
  CurrencyDollarIcon,
  CheckCircleIcon,
  ChartPieIcon,
} from '@heroicons/react/24/outline';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- NEW HOOKS for Authentication ---
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  // --- END NEW HOOKS ---

  // We'll map icons to our KPIs
  const kpiIcons = [
    <UsersIcon className="h-8 w-8 text-blue-500" />,
    <CurrencyDollarIcon className="h-8 w-8 text-green-500" />,
    <CheckCircleIcon className="h-8 w-8 text-indigo-500" />,
    <ChartPieIcon className="h-8 w-8 text-red-500" />,
  ];

  // --- UPDATED USEEFFECT ---
  // This hook now handles both auth checking and data fetching
  useEffect(() => {
    if (!isAuthenticated) {
      // If user is not logged in, redirect to login page
      router.push('/login');
    } else {
      // If user is logged in, fetch the data
      fetch('/api/stats')
        .then((res) => res.json())
        .then((apiData) => {
          setData(apiData);
          setLoading(false);
        });
    }
  }, [isAuthenticated, router]); // Re-run this effect when auth state or router changes
  // --- END UPDATED USEEFFECT ---


  // --- UPDATED LOADING & AUTH STATES ---

  // 1. If user is not authenticated, show a redirecting message
  //    The useEffect above will handle the actual redirect.
  if (!isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <h1 className="text-xl">Redirecting to login...</h1>
      </div>
    );
  }

  // 2. If user IS authenticated, but data is loading, show the
  //    dashboard shell with a loading message inside.
  if (loading) {
    return (
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8 flex items-center justify-center">
          <h1 className="text-xl font-semibold">Loading Dashboard Data...</h1>
        </main>
      </div>
    );
  }

  // 3. If user IS authenticated and data IS loaded, show the full dashboard.
  return (
    <>
      <Head>
        <title>Pro CRM Dashboard</title>
      </Head>
      {/* This 'flex' div is the new main layout */}
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />

        {/* This is the main content area */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Dashboard
          </h1>

          {/* --- KPI Cards Section (with icons) --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {data.kpis.map((kpi, index) => (
              <KpiCard key={kpi.id} title={kpi.title} value={kpi.value}>
                {/* We pass the icon as a child */}
                <div className="p-3 bg-gray-100 rounded-full">
                  {kpiIcons[index]}
                </div>
              </KpiCard>
            ))}
          </div>

          {/* --- Charts Section (now a 2x2 grid) --- */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <SalesChart chartData={data.salesPipeline} />
            <LeadSourceChart chartData={data.leadSources} />
          </div>

          {/* --- Table Section --- */}
          <TopDealsTable deals={data.topDeals} />
        </main>
      </div>
    </>
  );
}