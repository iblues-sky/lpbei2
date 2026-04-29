import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../hooks/useAuth';
import { Calendar, Briefcase, MessageSquare, Zap } from 'lucide-react';

export const DashboardLayout = () => {
  const { user } = useAuth();

  const creatorItems = [
    { href: '/dashboard', label: 'Overview', icon: <Zap size={20} /> },
    { href: '/events', label: 'My Events', icon: <Calendar size={20} /> },
    { href: '/bookings', label: 'Bookings', icon: <Briefcase size={20} /> },
    { href: '/messages', label: 'Messages', icon: <MessageSquare size={20} /> }
  ];

  const vendorItems = [
    { href: '/dashboard', label: 'Overview', icon: <Zap size={20} /> },
    { href: '/services', label: 'My Services', icon: <Briefcase size={20} /> },
    { href: '/requests', label: 'Booking Requests', icon: <Calendar size={20} /> },
    { href: '/messages', label: 'Messages', icon: <MessageSquare size={20} /> }
  ];

  const sidebarItems = user?.role === 'vendor' ? vendorItems : creatorItems;

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar items={sidebarItems} />
      <main className="flex-1 overflow-auto md:ml-0">
        <div className="md:p-8 p-4">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
