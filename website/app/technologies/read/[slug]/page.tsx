import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getKnowledgeItem, getKnowledgeItems } from '@/lib/mdx';
import { KnowledgeItemDetail } from '../../../principles/KnowledgeItemDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getKnowledgeItems('technologies').map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getKnowledgeItem('technologies', slug);
  if (!item) return { title: 'Not Found' };
  return { title: `${item.title} - Technologies` };
}

export default async function TechnologyReadPage({ params }: Props) {
  const { slug } = await params;
  const item = getKnowledgeItem('technologies', slug);
  if (!item) notFound();

  const sidebarItems = getKnowledgeItems('technologies');

  return <KnowledgeItemDetail item={item} domain="technologies" sidebarItems={sidebarItems} />;
}
