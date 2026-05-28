'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FadeIn } from '@/components/ui/FadeIn';

interface Blog {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  slug: string;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch('/api/blogs');
        if (response.ok) {
          const data = await response.json();
          setBlogs(data);
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      {/* Hero Section */}
      <section className="pt-24 pb-8 md:pt-32 md:pb-12 px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="max-w-[1160px] mx-auto text-center">
          <FadeIn>
            <h1 className="text-[2rem] md:text-[2.5rem] font-bold mb-4">
              Our <span className="text-grad-primary">Blogs</span>
            </h1>
            <p className="text-[1rem] text-[var(--color-text-muted)] max-w-[600px] mx-auto leading-relaxed">
              Discover insights, tips, and updates about web development, design, and digital solutions.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Blogs Grid */}
      <section className="pb-16 px-5 md:px-[clamp(20px,5vw,60px)]">
        <div className="max-w-[1160px] mx-auto">
          {isLoading ? (
            <div className="text-center py-16">Loading blogs...</div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-16 text-[var(--color-text-muted)]">
              No blogs published yet. Check back soon!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog, index) => (
                <FadeIn key={blog.id} delay={index * 0.1}>
                  <Link href={`/blogs/${blog.slug}`}>
                    <div className="group bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl overflow-hidden hover:border-[var(--color-accent-primary)] transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer h-full flex flex-col">
                      {/* Image */}
                      {blog.imageUrl && (
                        <div className="relative w-full h-[200px] overflow-hidden bg-[var(--color-bg)]">
                          <img
                            src={blog.imageUrl}
                            alt={blog.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-3 line-clamp-2 group-hover:text-[var(--color-accent-primary)] transition-colors">
                          {blog.title}
                        </h3>

                        <p className="text-[0.95rem] text-[var(--color-text-muted)] mb-4 line-clamp-3 flex-1">
                          {blog.content}
                        </p>

                        <div className="flex justify-between items-center pt-4 border-t border-[var(--color-border)]">
                          <span className="text-[0.85rem] text-[var(--color-text-muted)]">
                            {new Date(blog.createdAt).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                          <span className="text-[0.85rem] font-semibold text-[var(--color-accent-primary)] group-hover:translate-x-1 transition-transform">
                            Read More →
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
