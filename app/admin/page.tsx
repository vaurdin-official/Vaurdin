'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

interface Blog {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  createdAt: string;
  slug: string;
}

export default function AdminDashboard() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingBlogs, setIsLoadingBlogs] = useState(false);
  const [message, setMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const fetchBlogs = async () => {
    setIsLoadingBlogs(true);
    try {
      const response = await fetch('/api/blogs');
      if (response.ok) {
        const data = await response.json();
        setBlogs(data);
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setIsLoadingBlogs(false);
    }
  };

  // Fetch all blogs on component mount, and check auth
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setIsAuthenticated(true);
    }

    const timer = setTimeout(() => {
      fetchBlogs();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: loginUsername, password: loginPassword })
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        localStorage.setItem('adminToken', data.token);
        setIsAuthenticated(true);
      } else {
        setLoginError(data.message || 'Invalid credentials');
      }
    } catch (error) {
      setLoginError('Server error. Please try again.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAuthenticated(false);
    setLoginUsername('');
    setLoginPassword('');
  };

  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[var(--color-bg)] pt-32 px-5 flex items-center justify-center">
        <div className="w-full max-w-md bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-grad-primary mb-2">Admin Login</h1>
            <p className="text-[var(--color-text-muted)] text-sm">Sign in to manage your blog</p>
          </div>
          
          {loginError && (
            <div className="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm text-center">
              {loginError}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-2">Admin ID</label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="Enter admin ID"
                required
                className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password"
                required
                className="w-full px-4 py-3 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 mt-4 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white font-semibold rounded-lg hover:shadow-lg transition-all"
            >
              Sign In
            </button>
          </form>
        </div>
      </main>
    );
  }


  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        setImageUrl(data.url);
        setMessage('Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to upload image');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      setMessage('Error uploading image');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePostBlog = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage('Please fill in all required fields');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/blogs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          content,
          imageUrl,
        }),
      });

      if (response.ok) {
        const newBlog = await response.json();
        setBlogs([newBlog, ...blogs]);
        setTitle('');
        setContent('');
        setImageUrl('');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setMessage('Blog posted successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to post blog');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error posting blog:', error);
      setMessage('Error posting blog');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog?')) return;

    try {
      const response = await fetch(`/api/blogs?id=${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setBlogs(blogs.filter((blog) => blog.id !== id));
        setMessage('Blog deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to delete blog');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error deleting blog:', error);
      setMessage('Error deleting blog');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--color-bg)] pt-20">
      <div className="max-w-[1160px] mx-auto px-5 md:px-[clamp(20px,5vw,60px)] py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-grad-primary">Blog Admin Dashboard</h1>
          <div className="flex items-center gap-6">
            <Link href="/blogs" className="text-[var(--color-accent-primary)] hover:underline">
              View All Blogs →
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm px-4 py-2 rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)] transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Status Message */}
        {message && (
          <div className="mb-6 p-4 rounded-lg bg-[var(--color-surface-default)] border border-[var(--color-accent-primary)] text-[var(--color-accent-primary)]">
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Blog Form */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Create New Blog</h2>

              <form onSubmit={handlePostBlog} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-sm font-medium mb-2">Blog Title *</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter blog title"
                    className="w-full px-4 py-2 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors"
                  />
                </div>

                {/* Content */}
                <div>
                  <label className="block text-sm font-medium mb-2">Content *</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Enter blog content"
                    rows={8}
                    className="w-full px-4 py-2 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-medium mb-2">Upload Image</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full px-4 py-2 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] text-[var(--color-text-primary)] focus:border-[var(--color-accent-primary)] focus:outline-none transition-colors"
                  />
                  {imageUrl && (
                    <p className="text-sm text-[var(--color-accent-primary)] mt-2">Image uploaded ✓</p>
                  )}
                </div>

                {/* Image Preview */}
                {imageUrl && (
                  <div className="mt-4">
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="w-full h-auto rounded-lg object-cover max-h-[200px]"
                    />
                  </div>
                )}

                {/* Post Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-3 bg-gradient-to-r from-[var(--color-accent-primary)] to-[var(--color-accent-secondary)] text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Posting...' : 'Post Blog'}
                </button>
              </form>
            </div>
          </div>

          {/* Blogs List */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold mb-4">Your Blogs ({blogs.length})</h2>

            {isLoadingBlogs ? (
              <div className="text-center py-8">Loading blogs...</div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-8 text-[var(--color-text-muted)]">
                No blogs yet. Create your first blog!
              </div>
            ) : (
              <div className="space-y-4">
                {blogs.map((blog) => (
                  <div
                    key={blog.id}
                    className="bg-[var(--color-surface-default)] border border-[var(--color-border)] rounded-xl p-6 hover:border-[var(--color-accent-primary)] transition-all"
                  >
                    <div className="flex gap-4">
                      {blog.imageUrl && (
                        <img
                          src={blog.imageUrl}
                          alt={blog.title}
                          className="w-24 h-24 rounded-lg object-cover flex-shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-[var(--color-text-primary)] truncate">
                          {blog.title}
                        </h3>
                        <p className="text-sm text-[var(--color-text-muted)] line-clamp-2 mt-1">
                          {blog.content}
                        </p>
                        <div className="flex gap-2 mt-4 flex-wrap">
                          <Link
                            href={`/blogs/${blog.slug}`}
                            className="text-xs px-3 py-1 rounded-full bg-[var(--color-accent-primary)] text-white hover:opacity-80 transition-opacity"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => handleDeleteBlog(blog.id)}
                            className="text-xs px-3 py-1 rounded-full bg-red-500/20 text-red-500 hover:bg-red-500/30 transition-colors"
                          >
                            Delete
                          </button>
                          <span className="text-xs text-[var(--color-text-muted)] ml-auto">
                            {new Date(blog.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
