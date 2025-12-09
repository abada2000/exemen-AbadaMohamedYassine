'use client';

import { useParams } from 'next/navigation';
import DetailsProduitCard from '../../components/DetailsProduitCard';
import { produits } from '../../data/produits';

export default function ProduitDetailsPage() {
  const params = useParams();
  const produit = produits.find(p => p.id === parseInt(params.id));

  if (!produit) {
    return <div className="text-center py-12">Produit non trouvé</div>;
  }

  return (
    <div>
      <DetailsProduitCard produit={produit} />
    </div>
  );
}
