import { getAllPosts } from '../../lib/content'
import Link from 'next/link'

export default async function BlogPage() {
  const posts = await getAllPosts('blog-post')

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="mb-12">
          <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-4">
            Insights & Perspectives
          </h1>
          <p className="text-text-secondary text-xl">
            Thoughts on coaching, growth, and bridging the gap between sessions.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-background-elevated border border-border rounded-lg p-8">
              <h2 className="font-heading text-2xl text-text-primary mb-4">
                More insights coming soon
              </h2>
              <p className="text-text-muted">
                We're working on valuable content about coaching momentum, expert frameworks, and professional growth. Check back soon for our latest thinking.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article key={post.slug} className="bg-background-elevated border border-border rounded-lg p-6 hover:border-primary-light transition-colors">
                <Link href={`/blog/${post.slug}`} className="group">
                  <h2 className="font-heading text-2xl text-text-primary mb-3 group-hover:text-primary-light transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {post.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <time className="text-text-muted text-sm">
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </time>
                    <span className="text-primary text-sm font-medium group-hover:text-primary-light transition-colors">
                      Read more →
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}