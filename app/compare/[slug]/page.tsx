import { getAllPostSlugs, getPostBySlug } from '../../../lib/content'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs('comparison')
  return slugs.map(slug => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug('comparison', slug)
  
  if (!post) {
    return {
      title: 'Comparison Not Found',
      description: 'The requested comparison could not be found.'
    }
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.targetKeywords,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    }
  }
}

export default async function ComparisonPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug('comparison', slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-16 max-w-4xl">
        <article>
          <header className="mb-12">
            <h1 className="font-heading text-4xl md:text-5xl text-text-primary mb-6 leading-tight">
              {post.title}
            </h1>
            <p className="text-text-secondary text-xl leading-relaxed">
              {post.description}
            </p>
          </header>
          
          <div 
            className="prose prose-invert prose-lg max-w-none prose-headings:font-heading prose-headings:text-text-primary prose-p:text-text-secondary prose-p:leading-relaxed prose-strong:text-text-primary prose-a:text-primary hover:prose-a:text-primary-light prose-blockquote:border-l-primary prose-blockquote:text-text-secondary prose-code:text-accent prose-pre:bg-background-elevated prose-pre:border prose-pre:border-border prose-table:text-text-secondary prose-th:text-text-primary prose-th:border-border prose-td:border-border"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </div>
    </div>
  )
}