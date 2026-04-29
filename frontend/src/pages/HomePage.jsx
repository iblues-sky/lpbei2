import { ArrowRight, Sparkles, Users, Calendar, Zap } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const HomePage = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <Calendar size={32} className="text-primary" />,
      title: 'Easy Event Planning',
      description: 'Create and manage events in minutes'
    },
    {
      icon: <Users size={32} className="text-primary" />,
      title: 'Find Top Vendors',
      description: 'Browse vetted service providers'
    },
    {
      icon: <Zap size={32} className="text-primary" />,
      title: 'Instant Bookings',
      description: 'Connect and book with vendors instantly'
    },
    {
      icon: <Sparkles size={32} className="text-primary" />,
      title: 'Premium Experience',
      description: 'Enjoy a smooth, modern platform'
    }
  ];

  return (
    <>
      <Navbar
        links={[
          { href: '/vendors', label: 'Find Vendors' },
          { href: '/about', label: 'About' }
        ]}
        rightContent={
          isAuthenticated ? (
            <Button size="sm" onClick={() => window.location.href = '/dashboard'}>
              Dashboard
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={() => window.location.href = '/login'}>
                Login
              </Button>
              <Button size="sm" onClick={() => window.location.href = '/signup'}>
                Signup
              </Button>
            </div>
          )
        }
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-secondary text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Your Perfect Event Starts Here
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Book amazing vendors and create unforgettable events
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="ghost"
              onClick={() => window.location.href = isAuthenticated ? '/events' : '/signup'}
            >
              Get Started <ArrowRight size={20} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.location.href = isAuthenticated ? '/vendors' : '/login'}
            >
              Browse Vendors
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose EventHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} hoverable className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/20 to-secondary/20 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Plan Your Event?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands of happy customers and vendors
          </p>
          <Button
            size="lg"
            onClick={() => window.location.href = isAuthenticated ? '/dashboard' : '/signup'}
          >
            Start Now
          </Button>
        </div>
      </section>
    </>
  );
};

export default HomePage;
