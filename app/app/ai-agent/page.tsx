'use client'

import { useState } from 'react'
import { Send, Loader } from 'lucide-react'
import { useAIStream } from '@/hooks/use-ai-stream'

export default function AIAgentPage() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])
  const { stream, isLoading, response, setResponse } = useAIStream({
    endpoint: '/api/ai-agent',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    setMessages((prev) => [...prev, { role: 'user', content: input }])
    setInput('')
    setResponse('')

    // Stream AI response
    await stream(input)
  }

  // Update messages when response changes
  const displayMessages = messages
  if (response && (!displayMessages.length || displayMessages[displayMessages.length - 1].role === 'user')) {
    displayMessages.push({ role: 'assistant', content: response })
  } else if (response && displayMessages[displayMessages.length - 1].role === 'assistant') {
    displayMessages[displayMessages.length - 1].content = response
  }

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border px-8 py-6 bg-card">
        <h1 className="text-2xl font-bold text-foreground mb-1">AI Growth Agent</h1>
        <p className="text-muted-foreground">Ask for strategic recommendations to accelerate your growth</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 && !isLoading && (
            <div className="text-center py-12">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 rounded-lg p-12 mb-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">Welcome to AI Growth Agent</h2>
                <p className="text-muted-foreground mb-6">
                  Describe your growth challenge or ask for recommendations. Our AI will analyze your metrics and provide actionable insights.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <button
                    onClick={() => {
                      setInput(
                        'How can I improve my user acquisition cost while maintaining growth velocity?'
                      )
                    }}
                    className="p-4 bg-card border border-border rounded-lg text-left hover:border-primary/50 transition-colors"
                  >
                    <p className="font-medium text-foreground">Optimize Acquisition</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Get strategies to lower CAC while growing faster
                    </p>
                  </button>
                  <button
                    onClick={() => {
                      setInput(
                        'What are the best channels for reaching our target market and converting them?'
                      )
                    }}
                    className="p-4 bg-card border border-border rounded-lg text-left hover:border-primary/50 transition-colors"
                  >
                    <p className="font-medium text-foreground">Channel Strategy</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Identify optimal marketing channels for your business
                    </p>
                  </button>
                  <button
                    onClick={() => {
                      setInput('How can I increase customer retention and reduce churn?')
                    }}
                    className="p-4 bg-card border border-border rounded-lg text-left hover:border-primary/50 transition-colors"
                  >
                    <p className="font-medium text-foreground">Retention Tactics</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Strategies to keep customers and reduce churn rate
                    </p>
                  </button>
                  <button
                    onClick={() => {
                      setInput('What pricing strategy would maximize revenue while staying competitive?')
                    }}
                    className="p-4 bg-card border border-border rounded-lg text-left hover:border-primary/50 transition-colors"
                  >
                    <p className="font-medium text-foreground">Pricing Optimization</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Optimize pricing for maximum revenue capture
                    </p>
                  </button>
                </div>
              </div>
            </div>
          )}

          {displayMessages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-2xl px-6 py-4 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
              </div>
            </div>
          ))}

          {isLoading && !response && (
            <div className="flex justify-start">
              <div className="bg-card border border-border rounded-lg px-6 py-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader className="w-4 h-4 animate-spin" />
                  <span className="text-sm">AI is thinking...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border bg-card px-8 py-6">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask your growth question..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Sending
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Send
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
