'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FadeIn } from '@/components/ui/FadeIn';

interface Blog {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  slug: string;
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch('/api/blogs');
        if (response.ok) {
          const blogs = await response.json();
          const foundBlog = blogs.find((b: Blog) => b.slug === slug);
          if (foundBlog) {
            setBlog(foundBlog);
          } else {
            setNotFound(true);
          }
        }
      } catch (error) {
        console.error('Error fetching blog:', error);
        setNotFound(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlog();
  }, [slug]);

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center">Loading blog...</div>
      </main>
    );
  }

  if (notFound || !blog) {
    return (
      <main className="min-h-screen bg-[var(--color-bg)] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Blog Not Found</h1>
          <Link href="/blogs" className="text-[var(--color-accent-primary)] hover:underline">
            Back to all blogs →
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const readingTime = Math.ceil(blog.content.split(/\s+/).length / 200);

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      {/* Hero Image */}
      {blog.imageUrl && (
        <FadeIn>
          <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden bg-[var(--color-surface-default)]">
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>
      )}

      {/* Content */}
      <article className="py-16 md:py-24 px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="max-w-[800px] mx-auto">
          <FadeIn>
            {/* Navigation */}
            <Link
              href="/blogs"
              className="inline-flex items-center text-[var(--color-accent-primary)] hover:gap-2 transition-all mb-8"
            >
              ← Back to Blogs
            </Link>

            {/* Header */}
            <h1 className="text-4xl md:text-5xl font-black text-grad-primary mb-6 tracking-[-0.02em]">
              {blog.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 items-center text-[0.95rem] text-[var(--color-text-muted)] mb-8 pb-8 border-b border-[var(--color-border)]">
              <time dateTime={blog.createdAt}>{formattedDate}</time>
              <span>•</span>
              <span>{readingTime} min read</span>
            </div>

            {/* Body */}
            <div className="prose prose-invert max-w-none prose-p:text-[var(--color-text-muted)] prose-p:leading-relaxed prose-p:mb-6">
              {blog.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-[1.05rem] text-[var(--color-text-primary)] leading-relaxed mb-6 whitespace-pre-wrap">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="mt-16 pt-12 border-t border-[var(--color-border)]">
              <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl p-8">
                <h3 className="text-xl font-bold mb-3">More to explore?</h3>
                <p className="text-[var(--color-text-muted)] mb-6">
                  Check out more insights and updates on our blog.
                </p>
                <Link
                  href="/blogs"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
                >
                  View All Blogs
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </article>
    </main>
  );
}
