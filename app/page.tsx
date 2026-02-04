'use client'

import { useState } from 'react'
import { JsonLd } from '../components/content/JsonLd'

export default function HomePage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (data.success) {
        setIsSuccess(true)
        setEmail('')
      } else {
        setError(data.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Failed to join waitlist. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Sage Sessions',
    description: 'AI coaching companion providing voice conversations with thought leader personas for growth-oriented professionals seeking support between coaching sessions.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Early access signup'
    }
  }

  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the difference between Sage Sessions and traditional coaching?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Sage Sessions complements your existing coaching relationship by providing AI-powered conversations between your scheduled sessions. Think of it as having access to multiple thought leader perspectives when your human coach isn\'t available.'
        }
      },
      {
        '@type': 'Question',
        name: 'How does the voice conversation feature work?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our AI personas are trained on the speaking patterns, frameworks, and methodologies of renowned thought leaders. You can have natural voice conversations that feel authentic to each expert\'s approach and wisdom.'
        }
      },
      {
        '@type': 'Question',
        name: 'Can I consult multiple advisors in one session?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! One of our unique features is the ability to bring multiple expert perspectives into a single conversation. You might discuss strategy with Clayton Christensen and leadership with Brené Brown in the same session.'
        }
      },
      {
        '@type': 'Question',
        name: 'Is this a replacement for human coaching?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely not. Sage Sessions is designed to amplify and extend the momentum from your human coaching sessions. It\'s the bridge that keeps you growing between those valuable face-to-face conversations with your coach.'
        }
      }
    ]
  }

  return (
    <>
      <JsonLd data={structuredData} />
      <JsonLd data={faqData} />
      
      {/* Hero Section */}
      <section className="section pt-20 lg:pt-32">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6">
              <span className="badge-primary">Early Access Now Available</span>
            </div>
            <h1 className="heading-xl mb-6 animate-fade-in-up">
              Voice conversations with thought leaders between coaching sessions
            </h1>
            <p className="body-lg mb-8 max-w-3xl mx-auto animate-fade-in-up">
              Don't lose momentum waiting for your next coaching call. Get on-demand access to AI-powered conversations with expert personas using their authentic frameworks and voices.
            </p>
            <div className="animate-fade-in-up">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="input flex-1"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn btn-primary whitespace-nowrap"
                  >
                    {isLoading ? 'Joining...' : 'Join Early Access'}
                  </button>
                </form>
              ) : (
                <div className="max-w-md mx-auto p-4 bg-primary/10 border border-primary rounded-lg">
                  <p className="text-primary font-medium">Thanks! You're on the list.</p>
                  <p className="text-text-secondary text-sm mt-1">We'll notify you when early access opens.</p>
                </div>
              )}
              {error && (
                <p className="text-red-400 text-sm mt-2 max-w-md mx-auto">{error}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="section">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="heading-lg mb-6">Your board of advisors, always available</h2>
            <p className="body-lg">Think of it as having your board of advisors on speed dial, ready to talk through that decision that's keeping you up at night.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="heading-xs mb-3">Authentic Expert Voices</h3>
              <p className="body-md">Converse with AI personas calibrated to think and speak like renowned thought leaders, each bringing their signature frameworks to your specific challenges.</p>
            </div>
            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="heading-xs mb-3">Multi-Advisor Perspectives</h3>
              <p className="body-md">Bring multiple expert viewpoints into one conversation—imagine discussing strategy with both Clayton Christensen and Brené Brown on the same decision.</p>
            </div>
            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="heading-xs mb-3">Coaching Momentum Amplifier</h3>
              <p className="body-md">Bridge the gap between human coaching sessions with structured voice conversations that maintain your growth trajectory and deepen framework application.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-background-elevated">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="heading-lg mb-6">Between your coaching sessions, when you need that strategic thinking partner most</h2>
            <p className="body-lg">Real frameworks, authentic voices, available whenever your growth can't wait for the next scheduled call.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">1</div>
              <h3 className="heading-xs mb-2">Choose Your Advisors</h3>
              <p className="body-sm">Select from our library of thought leader personas based on your current challenge or growth area.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">2</div>
              <h3 className="heading-xs mb-2">Start the Conversation</h3>
              <p className="body-sm">Begin a natural voice conversation about your specific situation or decision.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">3</div>
              <h3 className="heading-xs mb-2">Apply Frameworks</h3>
              <p className="body-sm">Work through proven methodologies and frameworks with each expert's unique perspective.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">4</div>
              <h3 className="heading-xs mb-2">Maintain Momentum</h3>
              <p className="body-sm">Take insights back to your human coach with deeper clarity and continued progress.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-lg text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <details className="card group">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="heading-xs">What is the difference between Sage Sessions and traditional coaching?</h3>
                  <svg className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="body-md">Sage Sessions complements your existing coaching relationship by providing AI-powered conversations between your scheduled sessions. Think of it as having access to multiple thought leader perspectives when your human coach isn't available.</p>
                </div>
              </details>
              <details className="card group">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="heading-xs">How does the voice conversation feature work?</h3>
                  <svg className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="body-md">Our AI personas are trained on the speaking patterns, frameworks, and methodologies of renowned thought leaders. You can have natural voice conversations that feel authentic to each expert's approach and wisdom.</p>
                </div>
              </details>
              <details className="card group">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="heading-xs">Can I consult multiple advisors in one session?</h3>
                  <svg className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="body-md">Yes! One of our unique features is the ability to bring multiple expert perspectives into a single conversation. You might discuss strategy with Clayton Christensen and leadership with Brené Brown in the same session.</p>
                </div>
              </details>
              <details className="card group">
                <summary className="flex justify-between items-center cursor-pointer list-none">
                  <h3 className="heading-xs">Is this a replacement for human coaching?</h3>
                  <svg className="w-5 h-5 text-text-muted group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="body-md">Absolutely not. Sage Sessions is designed to amplify and extend the momentum from your human coaching sessions. It's the bridge that keeps you growing between those valuable face-to-face conversations with your coach.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-background-elevated">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-lg mb-6">Ready to maintain your coaching momentum?</h2>
            <p className="body-lg mb-8">Join thousands of growth-oriented professionals who never lose their stride between coaching sessions.</p>
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="input flex-1"
                  required
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn btn-primary whitespace-nowrap"
                >
                  {isLoading ? 'Joining...' : 'Get Early Access'}
                </button>
              </form>
            ) : (
              <div className="max-w-md mx-auto p-6 bg-primary/10 border border-primary rounded-lg">
                <p className="text-primary font-medium text-lg">You're all set!</p>
                <p className="text-text-secondary mt-2">We'll be in touch soon with your early access invitation.</p>
              </div>
            )}
            {error && (
              <p className="text-red-400 text-sm mt-3 max-w-md mx-auto">{error}</p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}