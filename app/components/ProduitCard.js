'use client';

export default function ProduitCard({ produit }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400 overflow-hidden">
        <img 
          src={produit.image} 
          alt={produit.nom}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22%3E%3Crect fill=%22%23e5e7eb%22 width=%22300%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%239ca3af%22%3EImage%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800">{produit.nom}</h3>
        <p className="text-sm text-gray-500 mb-2">{produit.categorie}</p>
        <p className="text-gray-600 text-sm mb-4">{produit.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-blue-600">{produit.prix} TND</span>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Détails
          </button>
        </div>
      </div>
    </div>
  );
}
