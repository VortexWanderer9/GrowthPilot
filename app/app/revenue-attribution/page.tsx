'use client'

import { useState, useMemo } from 'react'
import { generateRevenueAttribution } from '@/lib/mock-data'
import { PieChart, Pie, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, FunnelChart, Funnel } from 'recharts'
import { DollarSign, Target, TrendingUp } from 'lucide-react'

export default function RevenueAttributionPage() {
  const [attributionModel, setAttributionModel] = useState<'first-touch' | 'last-touch' | 'linear' | 'time-decay'>(
    'last-touch'
  )
  const revenueData = useMemo(() => generateRevenueAttribution(), [])

  const totalRevenue = revenueData.reduce((sum, r) => sum + r.revenue, 0)
  const totalConversions = revenueData.reduce((sum, r) => sum + r.conversions, 0)

  // Funnel data
  const funnelData = [
    { name: 'Awareness', value: 50000, fill: 'oklch(0.52 0.27 264)' },
    { name: 'Consideration', value: 35000, fill: 'oklch(0.55 0.26 255)' },
    { name: 'Conversion', value: 12800, fill: 'oklch(0.45 0.18 275)' },
    { name: 'Retention', value: 10200, fill: 'oklch(0.62 0.22 27)' },
  ]

  // Customer journey data
  const journeyData = [
    { step: 'Organic', count: 8200, revenue: 34000 },
    { step: 'Paid Ads', count: 5400, revenue: 28000 },
    { step: 'Social', count: 3800, revenue: 18000 },
    { step: 'Email', count: 2100, revenue: 12000 },
    { step: 'Referral', count: 1200, revenue: 8500 },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Revenue Attribution</h1>
        <p className="text-muted-foreground">Understand which channels drive revenue and optimize your marketing mix</p>
      </div>

      {/* Attribution Model Selector */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Attribution Model</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'first-touch', name: 'First-Touch', desc: 'Credits first interaction' },
            { id: 'last-touch', name: 'Last-Touch', desc: 'Credits last interaction' },
            { id: 'linear', name: 'Linear', desc: 'Equal credit all touches' },
            { id: 'time-decay', name: 'Time-Decay', desc: 'Credits recent interactions' },
          ].map((model) => (
            <button
              key={model.id}
              onClick={() => setAttributionModel(model.id as any)}
              className={`p-4 rounded-lg border-2 transition-all text-left ${
                attributionModel === model.id
                  ? 'bg-primary/10 border-primary'
                  : 'bg-background border-border hover:border-primary/50'
              }`}
            >
              <p className="font-semibold text-foreground text-sm">{model.name}</p>
              <p className="text-xs text-muted-foreground mt-1">{model.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
          <p className="text-3xl font-bold text-primary mb-2">${totalRevenue.toLocaleString()}</p>
          <p className="text-xs text-green-400">+12.5% from last month</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">Total Conversions</p>
          <p className="text-3xl font-bold text-accent mb-2">{totalConversions.toLocaleString()}</p>
          <p className="text-xs text-green-400">+8.2% conversion rate</p>
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm text-muted-foreground mb-2">Average Revenue per User</p>
          <p className="text-3xl font-bold text-secondary mb-2">
            ${(totalRevenue / totalConversions).toFixed(0)}
          </p>
          <p className="text-xs text-green-400">+3.1% from last period</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Revenue by Source */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Revenue by Source</h2>
          <div className="flex items-center justify-center h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={revenueData} dataKey="revenue" cx="50%" cy="50%" outerRadius={100} label>
                  {revenueData.map((_, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={
                        [
                          'oklch(0.52 0.27 264)',
                          'oklch(0.55 0.26 255)',
                          'oklch(0.45 0.18 275)',
                          'oklch(0.62 0.22 27)',
                          'oklch(0.48 0.24 170)',
                        ][idx % 5]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(0.12 0 0)',
                    border: '1px solid oklch(0.95 0 0 / 12%)',
                    borderRadius: '0.5rem',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Journey Funnel */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Conversion Funnel</h2>
          <ResponsiveContainer width="100%" height={300}>
            <FunnelChart margin={{ top: 20, right: 160, bottom: 20, left: 0 }}>
              <Funnel dataKey="value" data={funnelData} isAnimationActive={true}>
                {funnelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Funnel>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'oklch(0.12 0 0)',
                  border: '1px solid oklch(0.95 0 0 / 12%)',
                  borderRadius: '0.5rem',
                }}
              />
            </FunnelChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Attribution Details Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
        <div className="px-6 py-4 border-b border-border bg-background">
          <h2 className="text-lg font-semibold text-foreground">Channel Performance</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Source</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Revenue</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Conversions</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">ROI</th>
                <th className="px-6 py-3 text-right font-semibold text-foreground">Cost/Acquisition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {revenueData.map((row, idx) => (
                <tr key={idx} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          backgroundColor: [
                            'oklch(0.52 0.27 264)',
                            'oklch(0.55 0.26 255)',
                            'oklch(0.45 0.18 275)',
                            'oklch(0.62 0.22 27)',
                            'oklch(0.48 0.24 170)',
                          ][idx % 5],
                        }}
                      />
                      <span className="font-medium text-foreground">{row.source}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold text-primary">${row.revenue.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-right text-muted-foreground">{row.conversions}</td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold text-accent">{row.roi}x</span>
                  </td>
                  <td className="px-6 py-4 text-right text-muted-foreground">
                    ${(row.revenue / row.conversions).toFixed(0)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Target className="w-5 h-5" />
          Attribution Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="font-medium text-foreground mb-2">💰 Top Revenue Source</p>
            <p className="text-muted-foreground">
              Organic Search brings the most revenue ($45.2K) and has the highest ROI at 4.2x. Invest more in SEO and content marketing.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">📊 Channel Efficiency</p>
            <p className="text-muted-foreground">
              Email has the best ROI at 5.6x despite lower volume. Consider increasing email marketing campaigns.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">🎯 Growth Opportunity</p>
            <p className="text-muted-foreground">
              Referral channel shows promise at 6.2x ROI. Implement referral program to leverage existing customers.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">⚡ Quick Wins</p>
            <p className="text-muted-foreground">
              Reduce paid ad spend by 15% and reinvest in organic search and email for better overall ROI.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
