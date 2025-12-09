'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">TechStore © 2025</h3>
            <p className="text-gray-400 text-sm">
              Votre source fiable pour les meilleurs produits technologiques.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Liens utiles</h4>
            <ul className="text-gray-400 text-sm space-y-2">
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition">
                  Contactez-nous
                </Link>
              </li>
              <li>
                <Link href="/produits" className="hover:text-blue-400 transition">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-blue-400 transition">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-bold mb-4">Suivez-nous</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-lg">
                f
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-lg">
                𝕏
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-lg">
                📷
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition text-lg">
                in
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />
        <p className="text-center text-gray-500 text-sm">
          © 2025 TechStore. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
