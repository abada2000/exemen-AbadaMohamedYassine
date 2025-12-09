'use client';

import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const contactSchema = yup.object({
  name: yup.string().min(4, 'Minimum 4 caractères').required('Nom requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  telephone: yup.string().matches(/^\d{8}$/, 'Exactement 8 chiffres').required('Téléphone requis'),
  message: yup.string().max(300, 'Maximum 300 caractères').required('Message requis'),
});

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(contactSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert('Message envoyé avec succès !');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-md">
      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Nom</label>
        <input
          {...register('name')}
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="Votre nom"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Email</label>
        <input
          {...register('email')}
          type="email"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="votre@email.com"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Téléphone</label>
        <input
          {...register('telephone')}
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="12345678"
        />
        {errors.telephone && <p className="text-red-500 text-sm mt-1">{errors.telephone.message}</p>}
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 font-bold mb-2">Message</label>
        <textarea
          {...register('message')}
          rows="5"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="Votre message..."
        ></textarea>
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Envoyer
      </button>
    </form>
  );
}
