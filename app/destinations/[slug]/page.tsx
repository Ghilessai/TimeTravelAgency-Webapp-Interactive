import { notFound } from 'next/navigation'
import { destinations } from '@/lib/destinations-data'
import { DestinationDetailClient } from './destination-detail-client'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return Object.keys(destinations).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const destination = destinations[slug]
  if (!destination) return {}
  return {
    title: `${destination.title} — ChronoVoyage`,
    description: destination.description.slice(0, 160),
  }
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params
  const destination = destinations[slug]
  if (!destination) notFound()

  return <DestinationDetailClient destination={destination} />
}
