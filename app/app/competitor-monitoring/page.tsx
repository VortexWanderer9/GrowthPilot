'use client'

import { useState, useMemo } from 'react'
import { generateCompetitorData } from '@/lib/mock-data'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'

export default function CompetitorMonitoringPage() {
  const competitors = useMemo(() => generateCompetitorData(), [])
  const [selectedCompetitor, setSelectedCompetitor] = useState(competitors[0].id)
  const selected = competitors.find((c) => c.id === selectedCompetitor)

  // Generate trend data
  const trendData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    [competitors[0].name]: Math.floor(Math.random() * 50000) + 20000,
    [competitors[1].name]: Math.floor(Math.random() * 50000) + 20000,
    [competitors[2].name]: Math.floor(Math.random() * 50000) + 20000,
    [competitors[3].name]: Math.floor(Math.random() * 50000) + 20000,
  }))

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Competitor Monitoring</h1>
        <p className="text-muted-foreground">Track competitor activity and market positioning</p>
      </div>

      {/* Competitor Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {competitors.map((comp) => (
          <button
            key={comp.id}
            onClick={() => setSelectedCompetitor(comp.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              selectedCompetitor === comp.id
                ? 'bg-primary/10 border-primary'
                : 'bg-card border-border hover:border-primary/50'
            }`}
          >
            <p className="font-semibold text-foreground mb-3">{comp.name}</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Users:</span>
                <span className="text-foreground font-medium">{(comp.users / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Growth:</span>
                <span
                  className={`font-medium flex items-center gap-1 ${
                    comp.growth > 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {comp.growth > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {Math.abs(comp.growth).toFixed(1)}%
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Selected Competitor Details */}
      {selected && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Key Metrics */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">{selected.name} Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Monthly Users</span>
                <span className="text-2xl font-bold text-primary">{(selected.users / 1000).toFixed(1)}K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Monthly Revenue</span>
                <span className="text-2xl font-bold text-accent">${(selected.revenue / 1000).toFixed(0)}K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Growth Rate</span>
                <span
                  className={`text-2xl font-bold flex items-center gap-2 ${
                    selected.growth > 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {selected.growth > 0 ? <TrendingUp /> : <TrendingDown />}
                  {Math.abs(selected.growth).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Engagement</span>
                <span className="text-2xl font-bold text-secondary">{selected.engagement.toFixed(1)}%</span>
              </div>
            </div>
          </div>

          {/* Threat Assessment */}
          <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/30 rounded-lg p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-foreground mb-2">Threat Level: High</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {selected.name} is growing faster than market average. Monitor their new features and pricing closely.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Recently launched AI features</li>
                  <li>• Aggressive pricing strategy</li>
                  <li>• Strong social media presence</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Market Position */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Market Position</h3>
            <div className="flex items-center justify-center h-40">
              <PieChart width={200} height={200}>
                <Pie data={competitors} dataKey="users" cx="50%" cy="50%" outerRadius={60}>
                  {competitors.map((_, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={[
                        'oklch(0.52 0.27 264)',
                        'oklch(0.55 0.26 255)',
                        'oklch(0.45 0.18 275)',
                        'oklch(0.62 0.22 27)',
                      ][idx]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </div>
          </div>
        </div>
      )}

      {/* Competitor Growth Comparison */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-4">Competitor Growth Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.95 0 0 / 12%)" />
            <XAxis dataKey="month" stroke="oklch(0.65 0 0)" />
            <YAxis stroke="oklch(0.65 0 0)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.12 0 0)',
                border: '1px solid oklch(0.95 0 0 / 12%)',
                borderRadius: '0.5rem',
              }}
            />
            <Legend />
            {competitors.map((comp, idx) => (
              <Line
                key={comp.id}
                type="monotone"
                dataKey={comp.name}
                stroke={[
                  'oklch(0.52 0.27 264)',
                  'oklch(0.55 0.26 255)',
                  'oklch(0.45 0.18 275)',
                  'oklch(0.62 0.22 27)',
                ][idx]}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Competitive Insights */}
      <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Strategic Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium text-foreground mb-2">🎯 Market Opportunity</p>
            <p className="text-muted-foreground">
              {selected?.name} focuses on enterprise while leaving SMB market underserved. Consider targeting this segment.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">💡 Differentiation</p>
            <p className="text-muted-foreground">
              Their pricing is 30% higher than industry average. There&apos;s room for competitive pricing strategy.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">📊 Growth Strategy</p>
            <p className="text-muted-foreground">
              Partner approach is working better than direct sales. Consider building partner ecosystem.
            </p>
          </div>
          <div>
            <p className="font-medium text-foreground mb-2">🚀 Innovation Gap</p>
            <p className="text-muted-foreground">
              AI automation is becoming table-stakes. Competitors are all launching AI features - don&apos;t get left behind.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
