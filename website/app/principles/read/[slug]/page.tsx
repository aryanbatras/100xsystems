import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getKnowledgeItem, getKnowledgeItems } from '@/lib/mdx';
import { KnowledgeItemDetail } from '../../KnowledgeItemDetail';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getKnowledgeItems('principles').map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getKnowledgeItem('principles', slug);
  if (!item) return { title: 'Not Found' };
  return { title: `${item.title} - Principles` };
}

export default async function PrincipleReadPage({ params }: Props) {
  const { slug } = await params;
  const item = getKnowledgeItem('principles', slug);
  if (!item) notFound();

  const sidebarItems = getKnowledgeItems('principles');

  return <KnowledgeItemDetail item={item} domain="principles" sidebarItems={sidebarItems} />;
}
