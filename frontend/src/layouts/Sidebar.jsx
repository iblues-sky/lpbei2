import { LogOut, Menu, X, BarChart3, Settings, Heart } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Sidebar = ({ items = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden fixed top-20 left-4 z-30 p-2 bg-primary text-white rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6 pt-20 overflow-y-auto transform transition-transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } md:relative md:pt-6 md:translate-x-0`}>
        <div className="mb-8">
          <div className="font-bold text-2xl text-primary mb-2">EventHub</div>
          <div className="text-sm text-gray-400">
            <p>{user?.firstName} {user?.lastName}</p>
            <p className="text-xs capitalize">{user?.role}</p>
          </div>
        </div>

        <nav className="space-y-2 mb-8">
          {items.map(item => (
            <Link
              key={item.href}
              to={item.href}
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-gray-700 pt-4 space-y-2">
          <Link
            to="/settings"
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Settings size={20} />
            <span>Settings</span>
          </Link>
          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-red-600 transition-colors text-left"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-20"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
