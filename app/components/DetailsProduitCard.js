'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function DetailsProduitCard({ produit }) {
  const handleBuy = () => {
    alert('Commande confirmée');
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Image */}
        <div className="flex items-center justify-center bg-gray-200 rounded-lg min-h-96 overflow-hidden">
          <Image 
            src={produit.image} 
            alt={produit.nom}
            className="w-full h-full object-cover"
            width={400}
            height={400}
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22400%22%3E%3Crect fill=%22%23e5e7eb%22 width=%22400%22 height=%22400%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2220%22 fill=%22%239ca3af%22%3EImage%3C/text%3E%3C/svg%3E';
            }}
          />
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{produit.nom}</h1>
          <p className="text-lg text-blue-600 font-semibold mb-2">{produit.categorie}</p>
          <p className="text-gray-600 mb-6">{produit.description}</p>

          <div className="bg-gray-50 p-6 rounded-lg mb-6">
            <p className="text-sm text-gray-600 mb-2">Prix</p>
            <p className="text-4xl font-bold text-blue-600">{produit.prix} TND</p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleBuy}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition duration-300"
            >
              Acheter
            </button>
            <Link href="/produits" className="flex-1">
              <button className="w-full bg-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-400 transition duration-300">
                Retour
              </button>
            </Link>
          </div>
        </div>
      </div>
  );
}
