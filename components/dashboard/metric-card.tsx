'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'
import type { MetricCard as MetricCardType } from '@/lib/mock-data'

export function MetricCard({ label, value, change, trend }: MetricCardType) {
  const isPositive = trend === 'up'

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-2">{label}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${
            isPositive
              ? 'bg-green-500/15 text-green-400'
              : 'bg-red-500/15 text-red-400'
          }`}
        >
          {isPositive ? (
            <TrendingUp className="w-4 h-4" />
          ) : (
            <TrendingDown className="w-4 h-4" />
          )}
          <span>{Math.abs(change)}%</span>
        </div>
      </div>
    </div>
  )
}
