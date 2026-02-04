'use client'

interface JsonLdProps {
  data: Record<string, any>
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
      }}
    />
  )
}

// Typed variants for common schema types
export function OrganizationJsonLd({
  name,
  url,
  logo,
  description,
  sameAs = []
}: {
  name: string
  url: string
  logo?: string
  description?: string
  sameAs?: string[]
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    ...(logo && { logo }),
    ...(description && { description }),
    ...(sameAs.length > 0 && { sameAs })
  }

  return <JsonLd data={data} />
}

export function WebsiteJsonLd({
  name,
  url,
  description,
  publisher
}: {
  name: string
  url: string
  description?: string
  publisher?: {
    '@type': string
    name: string
  }
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    ...(description && { description }),
    ...(publisher && { publisher })
  }

  return <JsonLd data={data} />
}

export function FAQJsonLd({
  questions
}: {
  questions: Array<{
    question: string
    answer: string
  }>
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer
      }
    }))
  }

  return <JsonLd data={data} />
}