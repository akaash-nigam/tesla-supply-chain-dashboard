export const CHART_COLORS = [
  '#3b82f6', // Blue
  '#22c55e', // Green
  '#f59e0b', // Amber
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
] as const

export const STATUS_COLORS = {
  green: '#22c55e',
  amber: '#f59e0b',
  red: '#ef4444',
  blue: '#3b82f6',
} as const

export const PROJECT_COLORS: Record<string, string> = {
  'battery-supply-chain': '#3b82f6',
  'drivetrain-components': '#22c55e',
  'body-panels': '#f59e0b',
  'electronics-chips': '#8b5cf6',
  'charging-infrastructure': '#ec4899',
}
