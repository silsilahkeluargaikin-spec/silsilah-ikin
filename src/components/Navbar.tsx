import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebase';
import { useAuthStore } from '../store';

export default function Navbar() {
  const currentUser = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate('/login');
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  const navItems = [
    { path: '/dashboard', label: '🏠 Beranda', icon: '🏠' },
    { path: '/tree', label: '🌳 Silsilah', icon: '🌳' },
    { path: '/members', label: '👥 Anggota', icon: '👥' },
  ];

  const isActive = (path: string) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    if (path === '/tree') return location.pathname.startsWith('/tree');
    if (path === '/members') return location.pathname === '/members';
    return false;
  };

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50 border-b border-primary-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            className="text-2xl font-bold text-primary-800 cursor-pointer hover:text-primary-700 transition-colors"
            onClick={() => navigate('/dashboard')}
          >
            Silsilahku
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-primary-100 text-primary-800 shadow-sm'
                    : 'text-primary-600 hover:text-primary-800 hover:bg-primary-50'
                }`}
              >
                {item.label}
              </button>
            ))}

            {/* Add Button */}
            <button
              onClick={() => navigate('/tree/create')}
              className="px-4 py-2 bg-accent-500 text-white rounded-lg font-medium hover:bg-accent-600 transition-colors shadow-sm"
            >
              ➕ Tambah
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded-lg transition-colors"
            >
              <span className="text-xl">☰</span>
            </button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 px-4 py-2 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
            >
              {currentUser?.photoURL ? (
                <img
                  src={currentUser.photoURL}
                  alt={currentUser.displayName}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-200"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary-200 text-primary-700 flex items-center justify-center text-sm font-semibold">
                  {currentUser?.displayName?.slice(0, 2).toUpperCase() || 'GM'}
                </div>
              )}
              <div className="hidden sm:block text-left">
                <div className="text-sm font-semibold text-primary-800">
                  {currentUser?.displayName?.split(' ')[0] || 'Pengguna'}
                </div>
              </div>
              <span className="text-primary-600">{dropdownOpen ? '▲' : '▼'}</span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl overflow-hidden border border-primary-200">
                {/* Mobile Navigation */}
                <div className="md:hidden border-b border-primary-100">
                  {navItems.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => {
                        navigate(item.path);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 hover:bg-primary-50 transition-colors ${
                        isActive(item.path) ? 'bg-primary-100 text-primary-800' : 'text-primary-700'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      navigate('/tree/create');
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 bg-accent-500 text-white hover:bg-accent-600 transition-colors"
                  >
                    ➕ Tambah Silsilah
                  </button>
                </div>

                {/* User Actions */}
                <button
                  onClick={() => {
                    navigate('/profile');
                    setDropdownOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 text-primary-700 hover:bg-primary-50 font-medium transition-colors"
                >
                  👤 Profil Saya
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 font-medium transition-colors border-t border-primary-100"
                >
                  🚪 Keluar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
