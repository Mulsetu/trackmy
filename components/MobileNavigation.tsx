import React, { useState } from 'react';
import { Menu, X, Home, BarChart3, Users, Shield, LogOut, User } from 'lucide-react';
import { AuthUser } from '../lib/auth';

interface MobileNavigationProps {
  currentUser: AuthUser | null;
  onLogout: () => void;
  onNavigateToDashboard: () => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({
  currentUser,
  onLogout,
  onNavigateToDashboard
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    closeMenu();
    onLogout();
  };

  const handleDashboard = () => {
    closeMenu();
    onNavigateToDashboard();
  };

  if (!currentUser) return null;

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="lg:hidden p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        aria-label="Toggle menu"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={closeMenu}
          />
          
          {/* Menu Panel */}
          <div className="fixed right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl transform transition-transform duration-300 ease-in-out">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{currentUser.name}</p>
                  <p className="text-sm text-slate-500">{currentUser.role}</p>
                </div>
              </div>
              <button
                onClick={closeMenu}
                className="p-2 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Menu Items */}
            <nav className="p-4">
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={handleDashboard}
                    className="w-full flex items-center gap-3 px-3 py-2 text-left text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                  >
                    <Home className="h-5 w-5" />
                    <span>Dashboard</span>
                  </button>
                </li>
                
                {currentUser.role === 'Investor' && (
                  <li>
                    <button
                      onClick={handleDashboard}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      <BarChart3 className="h-5 w-5" />
                      <span>Portfolio</span>
                    </button>
                  </li>
                )}
                
                {currentUser.role === 'Admin' && (
                  <li>
                    <button
                      onClick={handleDashboard}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      <Users className="h-5 w-5" />
                      <span>User Management</span>
                    </button>
                  </li>
                )}
                
                {(currentUser.role === 'CA' || currentUser.role === 'CS') && (
                  <li>
                    <button
                      onClick={handleDashboard}
                      className="w-full flex items-center gap-3 px-3 py-2 text-left text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-md transition-colors"
                    >
                      <Shield className="h-5 w-5" />
                      <span>Compliance</span>
                    </button>
                  </li>
                )}
              </ul>

              {/* Divider */}
              <div className="my-4 border-t border-slate-200" />

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2 text-left text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default MobileNavigation;
