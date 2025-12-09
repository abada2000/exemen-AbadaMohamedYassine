'use client';

import ProduitCard from './ProduitCard';
import Link from 'next/link';

export default function ProduitList({ produits, filteredProduits }) {
  const displayProduits = filteredProduits || produits;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayProduits.map((produit) => (
        <Link key={produit.id} href={`/produits/${produit.id}`}>
          <div className="cursor-pointer">
            <ProduitCard produit={produit} />
          </div>
        </Link>
      ))}
    </div>
  );
}
