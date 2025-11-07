'use client';

import React from 'react';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import { useTheme } from 'next-themes';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  // wait for theme to load to avoid hydration mismatch
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  if (!mounted) return null;

  return (
    <nav className="bg-white dark:bg-koinbx-dark-row shadow-md sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="text-xl md:text-2xl font-bold">
                <span className="text-black dark:text-white">koin</span>
                <span className="text-koinbx-blue">bx</span>
              </div>
            </div>
            
            <div className="hidden lg:flex ml-10 space-x-4">
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-3 py-2 rounded-md text-sm font-medium transition">
                <span className="flex items-center gap-1">
                  Markets
                </span>
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-3 py-2 rounded-md text-sm font-medium transition">
                Fees
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-3 py-2 rounded-md text-sm font-medium transition">
                Trade
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-3 py-2 rounded-md text-sm font-medium transition">
                List Your Crypto
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-3 py-2 rounded-md text-sm font-medium transition">
                Earnings
              </a>
            </div>
            
            <div className="hidden md:flex lg:hidden ml-4 space-x-2">
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-2 py-2 rounded-md text-xs font-medium transition">
                Markets
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-2 py-2 rounded-md text-xs font-medium transition">
                Trade
              </a>
              <a href="#" className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-2 py-2 rounded-md text-xs font-medium transition">
                Earnings
              </a>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300"
              aria-label="Download"
            >
              <Download className="w-5 h-5" />
            </button>
            <button className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-4 py-2 rounded-md text-sm font-medium transition">
              Login
            </button>
            <button className="bg-koinbx-blue text-black px-6 py-2 rounded-md text-sm font-medium hover:bg-green-600 transition">
              Register
            </button>
          </div>
          
          <div className="hidden md:flex lg:hidden items-center space-x-2">
            <button 
              onClick={toggleTheme}
              className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300"
              aria-label="Toggle theme"
            >
              {resolvedTheme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue px-2 py-1.5 rounded-md text-xs font-medium transition">
              Login
            </button>
            <button className="bg-koinbx-blue text-white px-3 py-1.5 rounded-md text-xs font-medium hover:bg-green-600 transition">
              Register
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none transition"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-koinbx-dark-row border-t dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="block text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium transition">
              Markets
            </a>
            <a href="#" className="block text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium transition">
              Fees
            </a>
            <a href="#" className="block text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium transition">
              Trade
            </a>
            <a href="#" className="block text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium transition">
              List Your Crypto
            </a>
            <a href="#" className="block text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium transition">
              Earnings
            </a>
            <div className="border-t dark:border-gray-800 pt-3 flex flex-col space-y-2">
              <button 
                onClick={toggleTheme}
                className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium text-left transition"
              >
                {resolvedTheme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                <span>{resolvedTheme === "dark" ? 'Light Mode' : 'Dark Mode'}</span>
              </button>
              <button className="text-gray-700 dark:text-gray-300 hover:text-koinbx-blue hover:bg-gray-100 dark:hover:bg-gray-800 px-3 py-2 rounded-md text-base font-medium text-left transition">
                Login
              </button>
              <button className="bg-koinbx-blue text-white px-3 py-2 rounded-md text-base font-medium hover:bg-green-600 transition">
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

