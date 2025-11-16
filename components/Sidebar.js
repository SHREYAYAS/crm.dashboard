// components/Sidebar.js
import {
  ChartBarIcon,
  UsersIcon,
  CurrencyDollarIcon,
  CogIcon,
  HomeIcon,
  ArrowLeftOnRectangleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const { logout } = useAuth();
  const router = useRouter();

  const navigation = [
    { name: 'Dashboard', icon: HomeIcon, href: '/' },
    { name: 'Customers', icon: UsersIcon, href: '/customers' },
    { name: 'Deals', icon: CurrencyDollarIcon, href: '/deals' },
    { name: 'Analytics', icon: ChartBarIcon, href: '/analytics' },
    { name: 'Settings', icon: CogIcon, href: '/settings' },
  ];

  const isActive = (href) => {
    if (href === '/') return router.pathname === '/';
    return router.pathname.startsWith(href);
  };

  return (
    <div className="flex flex-col w-64 h-screen bg-gray-800 text-white">
      <div className="flex items-center justify-center h-16 shadow-md">
        <h1 className="text-xl font-bold">My CRM</h1>
      </div>
      <nav className="flex-1 px-2 py-4 space-y-2">
        {navigation.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center px-4 py-2 text-sm font-medium rounded-md group
                ${
                  active
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }
              `}
            >
              <item.icon
                className={`mr-3 h-6 w-6 ${
                  active ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-2 text-sm font-medium rounded-md group text-gray-300 hover:bg-gray-700 hover:text-white"
        >
          <ArrowLeftOnRectangleIcon className="mr-3 h-6 w-6 text-gray-400 group-hover:text-gray-300" />
          Log Out
        </button>
      </div>
    </div>
  );
}
