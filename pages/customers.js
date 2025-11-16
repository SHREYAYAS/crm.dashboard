import Head from 'next/head';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';
import Sidebar from '../components/Sidebar';

export default function CustomersPage() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100">
        <h1 className="text-xl">Redirecting to login...</h1>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Customers - CRM Dashboard</title>
      </Head>
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Customers</h1>
          <div className="rounded-lg border border-gray-200 bg-white p-6 text-gray-700">
            Customer management coming soon. You can add lists, filters, and detail views here.
          </div>
        </main>
      </div>
    </>
  );
}
