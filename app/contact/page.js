'use client';

import ContactForm from '../components/ContactForm';

export default function ContactPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-12">Contactez-nous</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form Column */}
        <div>
          <ContactForm />
        </div>

        {/* Contact Info Column */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Nos Coordonnées</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-gray-800 mb-2">Adresse</h3>
              <p className="text-gray-600">123 Rue de la Technologie, Tunis 1000, Tunisie</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">Téléphone</h3>
              <p className="text-gray-600">+216 71 123 456</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">Email</h3>
              <p className="text-gray-600">contact@techstore.tn</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-2">Horaires</h3>
              <p className="text-gray-600">
                Lun - Ven : 09:00 - 18:00<br />
                Sam : 10:00 - 16:00<br />
                Dim : Fermé
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
