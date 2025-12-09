'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '../../data/blogPosts';

export default function BlogPostPage() {
  const params = useParams();
  const post = blogPosts.find(p => p.id === parseInt(params.id));

  if (!post) {
    return <div className="text-center py-12">Article non trouvé</div>;
  }

  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/blog">
        <button className="text-blue-600 hover:text-blue-700 font-semibold mb-6">
          ← Retour au blog
        </button>
      </Link>

      <div className="w-full h-64 bg-gray-200 rounded-lg mb-8 flex items-center justify-center text-gray-400 overflow-hidden relative">
        <Image 
          src={post.image} 
          alt={post.titre}
          fill
          className="object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22300%22%3E%3Crect fill=%22%23e5e7eb%22 width=%22600%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2220%22 fill=%22%239ca3af%22%3EImage%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>

      <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.titre}</h1>
      
      <p className="text-gray-500 text-sm mb-8">
        Publié le {new Date(post.date).toLocaleDateString('fr-FR')}
      </p>

      <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
        <p>{post.contenu}</p>
      </div>

      <hr className="my-8" />

      <Link href="/blog">
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          Retour au blog
        </button>
      </Link>
    </div>
  );
}
