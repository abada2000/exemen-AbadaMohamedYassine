'use client';

import BlogPostList from '../components/BlogPostList';
import { blogPosts } from '../data/blogPosts';

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Notre Blog</h1>
      <p className="text-gray-600 mb-12 text-lg">
        Découvrez les derniers articles sur la technologie et l&apos;innovation
      </p>
      <BlogPostList posts={blogPosts} />
    </div>
  );
}
