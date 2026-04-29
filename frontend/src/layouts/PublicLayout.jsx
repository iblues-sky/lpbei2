import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';

export const PublicLayout = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <>
      <Navbar
        links={[
          { href: '/vendors', label: 'Find Vendors' },
          { href: '/about', label: 'About' }
        ]}
        rightContent={
          isAuthenticated ? (
            <div className="flex gap-3">
              <Button variant="outline" size="sm" onClick={() => window.location.href = '/dashboard'}>
                Dashboard
              </Button>
              <Button variant="ghost" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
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
      <main className="min-h-screen bg-gray-50">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
