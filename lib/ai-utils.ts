import { streamText, generateText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { mockAIInsights } from './mock-data'

export const aiModel = openai('gpt-4o-mini')

// Get system prompts for different features
export function getSystemPrompt(feature: 'growth' | 'viral' | 'content' | 'competitor' | 'revenue'): string {
  const prompts = {
    growth: `You are an expert growth strategist for SaaS companies. Provide actionable, data-driven recommendations for accelerating business growth. Focus on user acquisition, retention, and revenue optimization. Be specific with tactics and prioritize by impact.`,
    viral: `You are an expert in viral marketing and content strategy. Analyze content for viral potential considering: topic relevance, emotional appeal, shareability, and audience engagement patterns. Provide specific optimization tips and predict reach based on industry benchmarks.`,
    content: `You are a content intelligence expert. Analyze content performance patterns and provide insights on what resonates with audiences. Suggest topics, formats, and posting strategies based on engagement metrics and trends.`,
    competitor: `You are a competitive intelligence analyst. Provide strategic insights on competitor positioning, market threats, and opportunities. Be objective and base recommendations on observable data and market trends.`,
    revenue: `You are a revenue optimization specialist. Analyze customer acquisition channels, attribution patterns, and ROI metrics. Provide recommendations for optimizing marketing spend and improving customer lifetime value.`,
  }
  return prompts[feature]
}

// Stream AI response (for long-form content)
export async function streamAIResponse(
  systemPrompt: string,
  userMessage: string,
  context?: string
) {
  const fullPrompt = context ? `${userMessage}\n\nContext:\n${context}` : userMessage

  return streamText({
    model: aiModel,
    system: systemPrompt,
    messages: [
      {
        role: 'user',
        content: fullPrompt,
      },
    ],
  })
}

// Generate AI response (for quick analysis)
export async function generateAIResponse(
  systemPrompt: string,
  userMessage: string,
  context?: string
): Promise<string> {
  const fullPrompt = context ? `${userMessage}\n\nContext:\n${context}` : userMessage

  try {
    const result = await generateText({
      model: aiModel,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: fullPrompt,
        },
      ],
    })
    return result.text
  } catch (error) {
    console.error('AI generation error:', error)
    // Return mock insight as fallback
    const insights = mockAIInsights
    const keys = Object.keys(insights) as Array<keyof typeof mockAIInsights>
    const randomKey = keys[Math.floor(Math.random() * keys.length)]
    const randomInsight = insights[randomKey][Math.floor(Math.random() * insights[randomKey].length)]
    return randomInsight || 'Unable to generate insights at this time.'
  }
}

// Parse viral prediction JSON response
export function parseViralPrediction(response: string) {
  try {
    const jsonMatch = response.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
  } catch (e) {
    console.error('Failed to parse viral prediction:', e)
  }

  // Fallback mock prediction
  return {
    viralScore: Math.floor(Math.random() * 100),
    predictedReach: Math.floor(Math.random() * 1000000) + 50000,
    engagementRate: (Math.random() * 15).toFixed(1),
    postingTime: ['10 AM', '2 PM', '7 PM'][Math.floor(Math.random() * 3)],
    tips: [
      'Add visual elements to increase engagement',
      'Use trending hashtags in your niche',
      'Include a clear call-to-action',
    ],
  }
}
