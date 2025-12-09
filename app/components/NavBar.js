'use client';

import Link from 'next/link';

export default function NavBar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="30"
              height="30"
              viewBox="0 0 256 256"
              aria-hidden="true"
              className="w-6 h-6"
            >
              <g transform="translate(1.4065934065934016 1.4065934065934016) scale(2.81 2.81)">
                <path d="M 9 33.294 l 0 46.274 c 0 1.576 1.278 2.854 2.854 2.854 h 66.293 c 1.576 0 2.854 -1.278 2.854 -2.854 l 0 -46.274 l 0 -13.301 c 0 -1.576 -1.278 -2.854 -2.854 -2.854 H 11.854 C 10.278 17.14 9 18.417 9 19.993 L 9 33.294 z" fill="#40596B" strokeLinecap="round"/>
                <path d="M 69.335 43.125 H 54.623 c -1.176 0 -2.13 0.954 -2.13 2.13 v 33.307 h 18.972 V 45.255 C 71.465 44.079 70.511 43.125 69.335 43.125 z" fill="#D6E0EB" strokeLinecap="round"/>
                <path d="M 41.403 68.023 H 20.565 c -1.121 0 -2.03 -0.909 -2.03 -2.03 V 45.155 c 0 -1.121 0.909 -2.03 2.03 -2.03 h 20.839 c 1.121 0 2.03 0.909 2.03 2.03 v 20.839 C 43.433 67.115 42.524 68.023 41.403 68.023 z" fill="#D6E0EB" strokeLinecap="round"/>
                <path d="M 9.2 33.294 H 8.8 c -4.86 0 -8.8 -3.94 -8.8 -8.8 l 0 -3.054 c 5.481 -1.841 11.432 -2.016 18 0 v 3.054 C 18 29.354 14.06 33.294 9.2 33.294 z" fill="#E74E3A" strokeLinecap="round"/>
                <path d="M 27.2 33.294 h -0.4 c -4.86 0 -8.8 -3.94 -8.8 -8.8 V 21.44 c 6.388 -1.301 12.427 -1.433 18 0 v 3.054 C 36 29.354 32.06 33.294 27.2 33.294 z" fill="#B0B6BC" strokeLinecap="round"/>
                <path d="M 80.8 33.294 h 0.4 c 4.86 0 8.8 -3.94 8.8 -8.8 V 21.44 c -5.589 -1.483 -11.652 -1.253 -18 0 v 3.054 C 72 29.354 75.94 33.294 80.8 33.294 z" fill="#E74E3A" strokeLinecap="round"/>
                <path d="M 62.8 33.294 h 0.4 c 4.86 0 8.8 -3.94 8.8 -8.8 V 21.44 c -6 -2.558 -12 -2.558 -18 0 v 3.054 C 54 29.354 57.94 33.294 62.8 33.294 z" fill="#B0B6BC" strokeLinecap="round"/>
                <path d="M 36 21.44 c 0.929 -3.982 0.861 -8.649 0 -13.861 H 23.225 c -3.432 4.62 -5.173 9.241 -5.225 13.861 H 36 z" fill="#D6E0EB" strokeLinecap="round"/>
                <polygon points="0,21.44 11.39,7.58 23.23,7.58 18,21.44 " fill="#FF7058"/>
                <path d="M 54 21.44 c -2.167 -4.489 -1.851 -9.128 0 -13.861 h 12.775 c 4.264 5.189 6.219 9.858 5.225 13.861 H 54 z" fill="#D6E0EB" strokeLinecap="round"/>
                <polygon points="90,21.44 78.61,7.58 66.78,7.58 72,21.44 " fill="#FF7058"/>
                <path d="M 45.2 33.294 h -0.4 c -4.86 0 -8.8 -3.94 -8.8 -8.8 V 21.44 c 6 -2.558 12 -2.558 18 0 v 3.054 C 54 29.354 50.06 33.294 45.2 33.294 z" fill="#E74E3A" strokeLinecap="round"/>
                <polygon points="36,7.58 46.77,7.58 54,7.58 54,21.44 36,21.44 " fill="#FF7058"/>
              </g>
            </svg>
            <span className="text-xl font-bold text-blue-600">TechStore</span>
          </div>

          {/* Menu Links */}
          <ul className="hidden md:flex gap-8 items-center">
            <li>
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium">
                Accueil
              </Link>
            </li>
            <li>
              <Link href="/produits" className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium">
                Produits
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/blog" className="text-gray-700 hover:text-blue-600 transition duration-300 font-medium">
                Blog
              </Link>
            </li>
          </ul>

          {/* Inscription Button */}
          <Link 
            href="/inscription" 
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-400 transition duration-300 font-medium"
          >
            Inscription
          </Link>
        </div>

        {/* Mobile Menu (optional) */}
        <div className="md:hidden flex flex-col gap-2 pb-4">
          <Link href="/" className="text-gray-700 hover:text-blue-600 py-2">Accueil</Link>
          <Link href="/produits" className="text-gray-700 hover:text-blue-600 py-2">Produits</Link>
          <Link href="/contact" className="text-gray-700 hover:text-blue-600 py-2">Contact</Link>
          <Link href="/blog" className="text-gray-700 hover:text-blue-600 py-2">Blog</Link>
        </div>
      </div>
    </nav>
  );
}
