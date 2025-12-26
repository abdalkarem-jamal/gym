import React from 'react'

type Point = { x: number; y: number }

function scalePoints(values: number[], width: number, height: number, pad = 20): Point[] {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  return values.map((v, i) => ({ x: pad + (i * (width - pad * 2)) / Math.max(1, values.length - 1), y: pad + (height - pad * 2) * (1 - (v - min) / range) }))
}

export default function ProgressChart({ values, labels }: { values: number[]; labels?: string[] }) {
  const width = 600
  const height = 180
  if (!values || values.length === 0) return <div>No chart data</div>
  const pts = scalePoints(values, width, height)
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

  return (
    <svg width={width} height={height} style={{ maxWidth: '100%' }}>
      <rect x={0} y={0} width={width} height={height} fill="#fff" rx={6} />
      <path d={path} fill="none" stroke="#2b6df6" strokeWidth={2} />
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={3} fill="#2b6df6" />
          {labels && labels[i] && <text x={p.x} y={height - 4} fontSize={10} textAnchor="middle">{labels[i]}</text>}
        </g>
      ))}
    </svg>
  )
}
