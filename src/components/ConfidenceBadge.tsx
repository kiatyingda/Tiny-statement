import { type Confidence } from '../types'

interface Props {
  value: Confidence
}

export function ConfidenceBadge({ value }: Props) {
  return (
    <span className={`confidence-badge confidence-${value.toLowerCase()}`}>
      {value}
    </span>
  )
}
