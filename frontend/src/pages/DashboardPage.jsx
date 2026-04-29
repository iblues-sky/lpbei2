import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { bookingAPI, eventAPI, serviceAPI } from '../services/api';
import { SkeletonCard } from '../components/Skeleton';
import Card from '../components/Card';
import Badge from '../components/Badge';
import { Calendar, Briefcase, Star, TrendingUp } from 'lucide-react';

export const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        let data = {};
        if (user?.role === 'creator') {
          const [events, bookings] = await Promise.all([
            eventAPI.getMyEvents(),
            bookingAPI.getCreatorBookings()
          ]);
          data = {
            eventsCount: events.data.events.length,
            bookingsCount: bookings.data.bookings.length,
            pendingBookings: bookings.data.bookings.filter(b => b.status === 'pending').length
          };
        } else {
          const [services, bookings] = await Promise.all([
            serviceAPI.getMyServices(),
            bookingAPI.getVendorBookings()
          ]);
          data = {
            servicesCount: services.data.services.length,
            bookingsCount: bookings.data.bookings.length,
            pendingRequests: bookings.data.bookings.filter(b => b.status === 'pending').length
          };
        }
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user?.role]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const statCards = user?.role === 'creator' 
    ? [
        { icon: <Calendar className="text-blue-500" />, label: 'Events', value: stats?.eventsCount || 0 },
        { icon: <Briefcase className="text-green-500" />, label: 'Bookings', value: stats?.bookingsCount || 0 },
        { icon: <TrendingUp className="text-orange-500" />, label: 'Pending', value: stats?.pendingBookings || 0 },
        { icon: <Star className="text-yellow-500" />, label: 'Rating', value: user?.rating || 'N/A' }
      ]
    : [
        { icon: <Briefcase className="text-blue-500" />, label: 'Services', value: stats?.servicesCount || 0 },
        { icon: <Calendar className="text-green-500" />, label: 'Bookings', value: stats?.bookingsCount || 0 },
        { icon: <TrendingUp className="text-orange-500" />, label: 'Requests', value: stats?.pendingRequests || 0 },
        { icon: <Star className="text-yellow-500" />, label: 'Rating', value: user?.rating || 'N/A' }
      ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Welcome, {user?.firstName}!</h1>
        <p className="text-gray-600 mt-1">Here's your dashboard overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => (
          <Card key={idx}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className="text-4xl">{stat.icon}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <Card className="lg:col-span-2">
          <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
          <p className="text-gray-600">Your recent bookings and events will appear here</p>
        </Card>
        <Card>
          <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {user?.role === 'creator' ? (
              <>
                <a href="/events" className="block px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                  Create Event
                </a>
                <a href="/vendors" className="block px-4 py-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition">
                  Browse Vendors
                </a>
              </>
            ) : (
              <>
                <a href="/services" className="block px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition">
                  Add Service
                </a>
                <a href="/requests" className="block px-4 py-2 bg-secondary/10 text-secondary rounded-lg hover:bg-secondary/20 transition">
                  View Requests
                </a>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
