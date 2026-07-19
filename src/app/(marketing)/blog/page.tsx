import { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { blogPosts } from '@/lib/data/blog';

export const metadata: Metadata = {
  title: 'Blog & Resources - SecureEscrow',
  description: 'Insights and resources for safe transactions.',
};

export default function BlogListingPage() {
  return (
    <main className="bg-light min-h-screen pb-24">
      <div className="bg-dark text-light py-20 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-light">Insights and resources for safe transactions</h1>
        <p className="text-text-muted max-w-2xl mx-auto">Stay updated with the latest in escrow security and fintech.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <div key={post.slug} className="bg-white border border-border rounded-xl overflow-hidden shadow-sm flex flex-col">
            <div className="bg-dark/5 h-48 rounded-t-xl w-full"></div>
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between mb-4">
                <Badge variant="default">{post.category}</Badge>
                <span className="text-sm text-text-muted">{post.date}</span>
              </div>
              <h2 className="text-xl font-bold mb-3 text-dark">{post.title}</h2>
              <p className="text-text-muted mb-6 flex-grow">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="text-primary font-medium hover:underline inline-flex items-center">
                Read More →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
