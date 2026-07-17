'use client'

import { useState, useCallback } from 'react'

interface UseAIStreamOptions {
  endpoint: string
  onError?: (error: Error) => void
}

export function useAIStream({ endpoint, onError }: UseAIStreamOptions) {
  const [isLoading, setIsLoading] = useState(false)
  const [response, setResponse] = useState('')

  const stream = useCallback(
    async (message: string) => {
      setIsLoading(true)
      setResponse('')

      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ message }),
        })

        if (!res.ok) {
          throw new Error(`Failed to stream: ${res.statusText}`)
        }

        const reader = res.body?.getReader()
        if (!reader) throw new Error('No reader available')

        const decoder = new TextDecoder()

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const chunk = decoder.decode(value)
          // Parse streaming format: data: {json}
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const json = JSON.parse(line.slice(6))
                if (json.text) {
                  setResponse((prev) => prev + json.text)
                }
              } catch (e) {
                // Skip parse errors
              }
            }
          }
        }
      } catch (error) {
        const err = error instanceof Error ? error : new Error('Unknown error')
        onError?.(err)
        console.error('Stream error:', err)
      } finally {
        setIsLoading(false)
      }
    },
    [endpoint, onError]
  )

  return { stream, isLoading, response, setResponse }
}
