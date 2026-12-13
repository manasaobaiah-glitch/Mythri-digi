import { ArrowLeftRight, MapPin, Store, Users } from 'lucide-react'

// Placeholder figures until verified Mythri DigiTech statistics are available.
export const impactStats = [
  { label: 'Happy Customers', target: 10_000, icon: Users },
  { label: 'Retail Partners', target: 500, icon: Store },
  { label: 'Transactions Processed', target: 1_000_000, icon: ArrowLeftRight },
  { label: 'Cities Reached', target: 20, icon: MapPin },
] as const
