'use client'

import { useState } from 'react'
import { Zap, Loader, Copy, Download } from 'lucide-react'

interface Prediction {
  viralScore: number | string
  predictedReach: number | string
  engagementRate: string | number
  postingTime: string
  tips?: string[]
}

export default function ViralPredictionPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Blog',
    audience: 'General tech audience',
  })

  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const res = await fetch('/api/viral-prediction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await res.json()
      setPrediction(data)
    } catch (error) {
      console.error('Prediction error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = () => {
    const text = `${formData.title}\n\n${prediction ? `Viral Score: ${prediction.viralScore}/100\nPredicted Reach: ${prediction.predictedReach.toLocaleString()}\nEngagement Rate: ${prediction.engagementRate}%` : ''}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Viral Prediction Engine</h1>
        <p className="text-muted-foreground">Analyze your content for viral potential and get optimization tips</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 sticky top-8">
            <h2 className="text-lg font-semibold text-foreground mb-4">Content Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Content Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g. How to 10x Your Growth..."
                  required
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description of your content..."
                  rows={3}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                >
                  <option>Blog</option>
                  <option>Video</option>
                  <option>Social</option>
                  <option>Podcast</option>
                  <option>Webinar</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Target Audience</label>
                <input
                  type="text"
                  name="audience"
                  value={formData.audience}
                  onChange={handleInputChange}
                  placeholder="e.g. SaaS founders, Developers..."
                  className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !formData.title}
                className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Predict Viral Potential
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2">
          {prediction && (
            <div className="space-y-6">
              {/* Viral Score */}
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <p className="text-muted-foreground mb-4">Viral Score</p>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="oklch(0.25 0 0)"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="oklch(0.52 0.27 264)"
                        strokeWidth="8"
                        fill="none"
                        strokeDasharray={`${((typeof prediction.viralScore === 'number' ? prediction.viralScore : 0) / 100) * 351.858} 351.858`}
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div>
                        <p className="text-3xl font-bold text-foreground">{typeof prediction.viralScore === 'number' ? Math.round(prediction.viralScore) : prediction.viralScore}</p>
                        <p className="text-xs text-muted-foreground">/ 100</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Predicted Reach</p>
                  <p className="text-2xl font-bold text-primary">{typeof prediction.predictedReach === 'number' ? prediction.predictedReach.toLocaleString() : prediction.predictedReach}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Engagement Rate</p>
                  <p className="text-2xl font-bold text-accent">{typeof prediction.engagementRate === 'number' ? prediction.engagementRate.toFixed(1) : prediction.engagementRate}%</p>
                </div>
                <div className="col-span-2 bg-card border border-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Recommended Posting Time</p>
                  <p className="text-lg font-semibold text-foreground">{prediction.postingTime}</p>
                </div>
              </div>

              {/* Optimization Tips */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Optimization Tips</h3>
                <ul className="space-y-3">
                  {(prediction.tips || []).map((tip, idx) => (
                    <li key={idx} className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <p className="text-xs font-semibold text-primary">{idx + 1}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{tip}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={handleCopy}
                  className="flex-1 px-4 py-3 bg-primary/20 text-primary rounded-lg font-medium hover:bg-primary/30 transition-colors flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  {copied ? 'Copied!' : 'Copy Prediction'}
                </button>
              </div>
            </div>
          )}

          {!prediction && (
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-12 text-center">
              <Zap className="w-12 h-12 text-primary/40 mx-auto mb-4" />
              <p className="text-muted-foreground">
                Fill in the content details and click "Predict Viral Potential" to analyze your content
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
