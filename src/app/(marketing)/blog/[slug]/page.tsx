import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/Badge';
import { CTASection } from '@/components/sections/CTASection';
import { blogPosts } from '@/lib/data/blog';

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: `${post.title} - SecureEscrow Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  return (
    <main className="bg-light min-h-screen pb-0">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <Link href="/blog" className="text-text-muted hover:text-primary mb-8 inline-block">
          ← Back to blog
        </Link>
        
        <div className="mb-8">
          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-text-muted border-b border-border pb-8">
            <span>By {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime} read</span>
          </div>
        </div>

        <article className="prose prose-lg max-w-none text-dark mb-16">
          {post.content.split('\n').map((paragraph, index) => (
            paragraph.trim() ? <p key={index} className="mb-4">{paragraph}</p> : null
          ))}
        </article>
      </div>

      <CTASection 
        title="Start your secure transaction today"
        subtitle="Join thousands of users who trust SecureEscrow."
        primaryCTA={{ text: 'Contact Us', href: '/contact' }}
      />
    </main>
  );
}
