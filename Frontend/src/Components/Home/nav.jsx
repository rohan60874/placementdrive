'use client';

import Image from 'next/image';
import { Search } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { name: 'HOME', href: '/navbar' },
  { name: 'FRESHER JOBS', href: '/fresher-jobs' },
  { name: 'INTERNSHIP OPPORTUNITIES', href: '/internships' },
  { name: 'OFF CAMPUS JOBS', href: '/off-campus' },
  { name: 'ABOUT', href: '/about' },
  { name: 'PRIVACY POLICY', href: '/privacy' },
  { name: 'DISCLAIMER', href: '/disclaimer' },
  { name: 'CONTACT', href: '/contactus' },
];

const Navbar = () => {
  return (
    <header className="w-full shadow-sm sticky top-0 z-50 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image
            src="/logoo.png" // Place your logo image in public/logo.png
            alt="Placement Drive Logo"
            width={100}
            height={100}
          />
         
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex space-x-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-blue-900 hover:text-blue-600 transition"
            >
              {link.name}
            </Link>
          ))}

          {/* Search Icon */}
          <button className="text-blue-900 hover:text-blue-600 transition">
            <Search size={18} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
