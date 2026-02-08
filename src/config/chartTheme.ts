export const chartTheme = {
  axis: {
    tick: { fill: '#737373', fontSize: 11 },
    line: { stroke: '#262626' },
  },
  grid: {
    stroke: '#1e1e1e',
    strokeDasharray: '3 3',
  },
  tooltip: {
    contentStyle: {
      backgroundColor: '#1e1e1e',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      color: '#f5f5f5',
      fontSize: '12px',
      padding: '8px 12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    },
    labelStyle: {
      color: '#a3a3a3',
      fontSize: '11px',
      marginBottom: '4px',
    },
  },
  colors: ['#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'],
} as const
