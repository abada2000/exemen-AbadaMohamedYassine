'use client';

import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const inscriptionSchema = yup.object({
  nom: yup.string().min(5, 'Minimum 5 caractères').required('Nom requis'),
  cin: yup.string().matches(/^\d{8}$/, 'Exactement 8 chiffres').required('CIN requis'),
  email: yup.string().email('Email invalide').required('Email requis'),
  password: yup.string().min(6, 'Minimum 6 caractères').required('Mot de passe requis'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Les mots de passe ne correspondent pas')
    .required('Confirmation requise'),
  acceptConditions: yup.boolean().oneOf([true], 'Vous devez accepter les conditions'),
});

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(inscriptionSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    alert('Inscription réussie !');
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Créer un compte</h2>

      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Nom</label>
        <input
          {...register('nom')}
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="Votre nom complet"
        />
        {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">CIN</label>
        <input
          {...register('cin')}
          type="text"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="12345678"
        />
        {errors.cin && <p className="text-red-500 text-sm mt-1">{errors.cin.message}</p>}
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
        <label className="block text-gray-700 font-bold mb-2">Mot de passe</label>
        <input
          {...register('password')}
          type="password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="••••••"
        />
        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 font-bold mb-2">Confirmer le mot de passe</label>
        <input
          {...register('confirmPassword')}
          type="password"
          className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-600"
          placeholder="••••••"
        />
        {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
      </div>

      <div className="mb-6">
        <label className="flex items-center gap-2">
          <input
            {...register('acceptConditions')}
            type="checkbox"
            className="w-4 h-4"
          />
          <span className="text-gray-700">J&apos;accepte les conditions</span>
        </label>
        {errors.acceptConditions && <p className="text-red-500 text-sm mt-1">{errors.acceptConditions.message}</p>}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white font-bold py-2 rounded-lg hover:bg-blue-700 transition"
      >
        S&apos;inscrire
      </button>
    </form>
  );
}
