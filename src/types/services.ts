export type ServiceVisual = 'card' | 'currency' | 'terminal'

export interface ServiceSlide {
  id: string
  tab: string
  title: string
  description: string
  action: string
  videoSrc: string
  posterSrc: string
  details: readonly string[]
}
