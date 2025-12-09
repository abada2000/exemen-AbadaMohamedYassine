'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div>
      {/* Banner Section */}
      <div className="bg-linear-to-r from-blue-600 to-blue-800 text-white rounded-lg p-12 text-center mb-12">
        <div className="text-6xl mb-4">💻🚀📱</div>
        <h1 className="text-4xl font-bold mb-4">Bienvenue sur TechStore</h1>
        <p className="text-xl text-blue-100 mb-8">
          Découvrez les meilleurs produits technologiques au meilleur prix
        </p>
        
        <div className="flex justify-center gap-4 flex-wrap">
          <Link href="/produits">
            <button className="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition duration-300">
              Voir les Produits
            </button>
          </Link>
          <Link href="/inscription">
            <button className="bg-blue-700 text-white font-bold px-8 py-3 rounded-lg hover:bg-blue-800 transition duration-300 border border-white">
              S&apos;inscrire
            </button>
          </Link>
        </div>
      </div>

      {/* Featured Products Section */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Produits en vedette</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-2">Smartphones</h3>
            <p className="text-gray-600">Les derniers modèles haute performance</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">💻</div>
            <h3 className="text-xl font-bold mb-2">Ordinateurs</h3>
            <p className="text-gray-600">Puissants et fiables pour tous les besoins</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center hover:shadow-lg transition">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-bold mb-2">Accessoires</h3>
            <p className="text-gray-600">Complétez votre équipement technologique</p>
          </div>
        </div>
      </div>
    </div>
  );
}
