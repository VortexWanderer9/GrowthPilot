import { streamText } from 'ai'
import { openai } from '@ai-sdk/openai'
import { generateMetrics, generateChartData, generateRevenueAttribution } from '@/lib/mock-data'

export const maxDuration = 30

export async function POST(req: Request) {
  try {
    const { message } = await req.json()

    if (!message) {
      return new Response('No message provided', { status: 400 })
    }

    // Get current metrics as context
    const metrics = generateMetrics()
    const chartData = generateChartData()
    const revenue = generateRevenueAttribution()

    const context = `
Current Business Metrics:
- Active Users: ${metrics[0].value} (${metrics[0].change}% ${metrics[0].trend})
- Revenue: ${metrics[1].value} (${metrics[1].change}% ${metrics[1].trend})
- Conversion Rate: ${metrics[2].value}
- Viral Score: ${metrics[3].value}
- Engagement Rate: ${metrics[4].value}

Revenue by Source:
${revenue.map((r) => `- ${r.source}: $${r.revenue.toLocaleString()} (ROI: ${r.roi}x)`).join('\n')}

These are the key metrics to base recommendations on. Be strategic and actionable.
    `

    const systemPrompt = `You are an expert growth strategist for SaaS companies. 
Provide actionable, data-driven recommendations for accelerating business growth. 
Focus on user acquisition, retention, and revenue optimization. 
Be specific with tactics and prioritize by impact.
Format your response with clear sections using markdown formatting.`

    const result = await streamText({
      model: openai('gpt-4o-mini'),
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `${message}\n\nContext:\n${context}`,
        },
      ],
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error('AI Agent error:', error)
    return new Response('Failed to generate recommendations', { status: 500 })
  }
}
