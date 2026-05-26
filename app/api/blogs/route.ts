import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'public', 'blogs-data');
const blogsFile = path.join(dataDir, 'blogs.json');

interface BlogData {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  slug: string;
  createdAt: string;
}

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    try {
      await fs.access(blogsFile);
    } catch {
      await fs.writeFile(blogsFile, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Error creating data directory:', error);
  }
}

// Generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

// GET - Retrieve all blogs
export async function GET() {
  try {
    await ensureDataDir();
    const data = await fs.readFile(blogsFile, 'utf-8');
    const blogs: BlogData[] = JSON.parse(data);
    // Sort by newest first
    blogs.sort(
      (a: BlogData, b: BlogData) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return NextResponse.json(blogs);
  } catch (error) {
    console.error('Error reading blogs:', error);
    return NextResponse.json([]);
  }
}

// POST - Create new blog
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, content, imageUrl } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title and content are required' },
        { status: 400 }
      );
    }

    await ensureDataDir();
    const data = await fs.readFile(blogsFile, 'utf-8');
    const blogs = JSON.parse(data);

    const slug = generateSlug(title);
    const newBlog = {
      id: Date.now().toString(),
      title,
      content,
      imageUrl: imageUrl || '',
      slug,
      createdAt: new Date().toISOString(),
    };

    blogs.push(newBlog);
    await fs.writeFile(blogsFile, JSON.stringify(blogs, null, 2));

    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    console.error('Error creating blog:', error);
    return NextResponse.json(
      { error: 'Failed to create blog' },
      { status: 500 }
    );
  }
}

// DELETE - Delete a blog
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Blog ID is required' },
        { status: 400 }
      );
    }

    await ensureDataDir();
    const data = await fs.readFile(blogsFile, 'utf-8');
    let blogs: BlogData[] = JSON.parse(data);

    blogs = blogs.filter((blog: BlogData) => blog.id !== id);
    await fs.writeFile(blogsFile, JSON.stringify(blogs, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting blog:', error);
    return NextResponse.json(
      { error: 'Failed to delete blog' },
      { status: 500 }
    );
  }
}
