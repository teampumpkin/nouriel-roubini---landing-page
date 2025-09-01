import { Metadata } from 'next'
import { Biography } from '../components/screens/Biography/Biography'

export const metadata: Metadata = {
  title: 'Biography - Dr. Nouriel Roubini',
  description: 'Learn about Dr. Nouriel Roubini, one of the world\'s most influential economists and thought leaders. Discover his achievements, insights, and global impact on economic thought.',
  openGraph: {
    title: 'Biography - Dr. Nouriel Roubini',
    description: 'Learn about Dr. Nouriel Roubini, one of the world\'s most influential economists and thought leaders.',
    url: '/',
    type: 'website',
  },
}

export default function HomePage() {
  return <Biography />
}