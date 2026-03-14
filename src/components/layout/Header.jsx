import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext.jsx';
import { 
  Menu, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Monitor, 
  User, 
  Shield,
  Settings, 
  LogOut,
  ChevronDown
} from 'lucide-react';

const Header = ({ sidebarOpen, setSidebarOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeDropdownRef = useRef(null);

  const notifications = [
    { id: 1, text: 'Admin John added new admin', time: '5 min ago', read: false },
    { id: 2, text: 'User Michael registered', time: '1 hour ago', read: false },
    { id: 3, text: 'Settings updated', time: '3 hours ago', read: true },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(event.target)) {
        setThemeOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleThemeChange = (newTheme) => {
    toggleTheme(newTheme);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-gray-800 dark:bg-gray-900/95 dark:supports-[backdrop-filter]:bg-gray-900/60">
      <div className="flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
          >
            <Menu className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </button>
          
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input w-80 pl-10 pr-4 py-2 border border-gray-200 rounded-lg bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-800/90 dark:text-white"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
            >
              <Bell className="h-5 w-5 text-gray-700 dark:text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-600 text-xs text-white font-semibold shadow-sm">
                  {unreadCount}
                </span>
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-white/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-xl shadow-2xl dark:border-gray-600/30 dark:from-gray-800/60 dark:via-gray-800/40 dark:to-gray-800/20">
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`border-b border-gray-100 p-4 last:border-b-0 dark:border-gray-700 ${
                          !notification.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                        }`}
                      >
                        <p className="text-sm text-gray-900 dark:text-white">{notification.text}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{notification.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">John Doe</span>
              <ChevronDown className="h-4 w-4 text-gray-700 dark:text-gray-300" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-white/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-xl shadow-2xl dark:border-gray-600/30 dark:from-gray-800/60 dark:via-gray-800/40 dark:to-gray-800/20">
                <div className="p-4">
                  {/* Profile Header */}
                  <div className="flex items-center gap-4 pb-4 border-b border-white/20 dark:border-gray-600/20 mb-4">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
                      <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">John Doe</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">john.doe@example.com</p>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="space-y-2">
                    <Link 
                      to="/account/profile" 
                      className="group flex items-center gap-3 rounded-xl p-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                    >
                      <User className={`h-4 w-4 text-gray-600 dark:text-gray-400 transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400`} />
                      <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Profile</span>
                    </Link>
                    <Link 
                      to="/account/security" 
                      className="group flex items-center gap-3 rounded-xl p-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                    >
                      <Shield className={`h-4 w-4 text-gray-600 dark:text-gray-400 transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400`} />
                      <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Security</span>
                    </Link>
                    <Link 
                      to="/account/settings" 
                      className="group flex items-center gap-3 rounded-xl p-3 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                    >
                      <Settings className={`h-4 w-4 text-gray-600 dark:text-gray-400 transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400`} />
                      <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Settings</span>
                    </Link>
                    <div className="border-t border-white/20 dark:border-gray-600/20 pt-2 mt-2">
                      <button className="group flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-red-50 dark:hover:bg-red-900/30 transition-all duration-200 text-red-600 dark:text-red-400">
                        <LogOut className={`h-4 w-4 transition-colors duration-200 group-hover:text-red-700 dark:group-hover:text-red-300`} />
                        <span className="font-medium transition-colors duration-200 group-hover:text-red-700 dark:group-hover:text-red-300">Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => themeOpen ? setThemeOpen(false) : setThemeOpen(true)}
              className="h-11 w-11 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 p-0 hover:from-gray-200 hover:to-gray-300 dark:hover:from-gray-600 dark:hover:to-gray-700 transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center"
            >
              {theme === 'light' ? <Sun className="h-5 w-5 text-yellow-500" /> : theme === 'dark' ? <Moon className="h-5 w-5 text-blue-400" /> : <Monitor className="h-5 w-5 text-gray-600 dark:text-gray-400" />}
            </button>

            {themeOpen && (
              <div ref={themeDropdownRef} className="absolute right-0 mt-2 w-48 rounded-2xl border border-white/30 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-xl shadow-2xl dark:border-gray-600/30 dark:from-gray-800/60 dark:via-gray-800/40 dark:to-gray-800/20">
                <div className="p-2">
                  <button
                    onClick={() => {
                      handleThemeChange('light');
                      setThemeOpen(false);
                    }}
                    className={`group flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-blue-500 hover:text-white transition-all duration-200 ${
                      theme === 'light' ? 'text-blue-600 dark:text-blue-400' : ''
                    } dark:text-white`}
                  >
                    <Sun className={`h-4 w-4 text-yellow-500 transition-colors duration-200 ${
                      theme === 'light' ? 'group-hover:text-white' : ''
                    }`} />
                    <span className="font-medium">Light</span>
                  </button>
                  <button
                    onClick={() => {
                      handleThemeChange('dark');
                      setThemeOpen(false);
                    }}
                    className={`group flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-blue-500 hover:text-white transition-all duration-200 ${
                      theme === 'dark' ? 'text-blue-600 dark:text-blue-400' : ''
                    } dark:text-white`}
                  >
                    <Moon className={`h-4 w-4 text-blue-400 transition-colors duration-200 ${
                      theme === 'dark' ? 'group-hover:text-white' : ''
                    }`} />
                    <span className="font-medium">Dark</span>
                  </button>
                  <button
                    onClick={() => {
                      handleThemeChange('system');
                      setThemeOpen(false);
                    }}
                    className={`group flex w-full items-center gap-3 rounded-xl p-3 text-sm hover:bg-blue-500 hover:text-white transition-all duration-200 ${
                      theme === 'system' ? 'text-blue-600 dark:text-blue-400' : ''
                    } dark:text-white`}
                  >
                    <Monitor className={`h-4 w-4 text-gray-600 dark:text-gray-400 transition-colors duration-200 ${
                      theme === 'system' ? 'group-hover:text-white' : ''
                    }`} />
                    <span className="font-medium">System</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
