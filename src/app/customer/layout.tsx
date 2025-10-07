'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/customer" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <span className="font-bold text-xl">RestBook</span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/customer"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  pathname === '/customer' ? 'text-orange-600' : 'text-gray-700'
                }`}
              >
                Home
              </Link>
              <Link
                href="/customer/venues"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  pathname?.includes('/venues') ? 'text-orange-600' : 'text-gray-700'
                }`}
              >
                Explore Venues
              </Link>
              <Link
                href="/customer/bookings"
                className={`text-sm font-medium transition-colors hover:text-orange-600 ${
                  pathname?.includes('/bookings') ? 'text-orange-600' : 'text-gray-700'
                }`}
              >
                My Bookings
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <>
                  <span className="text-sm text-gray-600">Hi, {user.name}</span>
                  <Button onClick={logout} variant="outline" size="sm">
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/customer/login">
                    <Button variant="ghost" size="sm">
                      Login
                    </Button>
                  </Link>
                  <Link href="/customer/register">
                    <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                      Register
                    </Button>
                  </Link>
                </>
              )}
            </div>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4">
              <Link
                href="/customer"
                className="block text-sm font-medium text-gray-700 hover:text-orange-600"
              >
                Home
              </Link>
              <Link
                href="/customer/venues"
                className="block text-sm font-medium text-gray-700 hover:text-orange-600"
              >
                Explore Venues
              </Link>
              <Link
                href="/customer/bookings"
                className="block text-sm font-medium text-gray-700 hover:text-orange-600"
              >
                My Bookings
              </Link>
              {user ? (
                <Button onClick={logout} variant="outline" size="sm" className="w-full">
                  Logout
                </Button>
              ) : (
                <div className="space-y-2">
                  <Link href="/customer/login" className="block">
                    <Button variant="ghost" size="sm" className="w-full">
                      Login
                    </Button>
                  </Link>
                  <Link href="/customer/register" className="block">
                    <Button size="sm" className="w-full bg-orange-600 hover:bg-orange-700">
                      Register
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <main>{children}</main>

      <footer className="bg-gray-900 text-white mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">RestBook</h3>
              <p className="text-gray-400 text-sm">
                Premium venue booking platform for unforgettable dining experiences.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/customer" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/customer/venues" className="hover:text-white">
                    Explore
                  </Link>
                </li>
                <li>
                  <Link href="/customer/about" className="hover:text-white">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Business</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/business" className="hover:text-white">
                    Venue Owner Login
                  </Link>
                </li>
                <li>
                  <Link href="/business/register" className="hover:text-white">
                    List Your Venue
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>support@restbook.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2025 RestBook. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
