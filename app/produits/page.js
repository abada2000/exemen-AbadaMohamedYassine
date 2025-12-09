'use client';

import { useState } from 'react';
import ProduitList from '../components/ProduitList';
import { produits } from '../data/produits';

export default function ProduitsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProduits = produits.filter((produit) =>
    produit.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produit.categorie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Nos Produits</h1>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-6 py-3 border rounded-lg shadow-sm focus:outline-none focus:border-blue-600"
        />
      </div>

      {/* Products List */}
      {filteredProduits.length > 0 ? (
        <ProduitList produits={produits} filteredProduits={filteredProduits} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Aucun produit trouvé</p>
        </div>
      )}
    </div>
  );
}
