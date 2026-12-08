import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import content from "@/components/ciclo-2027.json"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return content.articles.map(({ id }) => ({ slug: id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = content.articles.find(({ id }) => id === slug)
  if (!article) notFound()
  return { title: `${article.title} | Cuaderno Sefirots`, description: article.deck }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = content.articles.find(({ id }) => id === slug)
  if (!article) notFound()
  const related = content.articles.find(({ id, category }) => id !== article.id && category === article.category)
    ?? content.articles.find(({ id }) => id !== article.id)
  return <><div className="editorial-nav"><Link className="wordmark" href="/">SEFIROTS</Link></div>
    <main className="editorial-shell editorial-article">
      <Link className="editorial-back textlink" href="/cuaderno">← Cuaderno Sefirots</Link>
      <article>
        <p className="eyebrow">{article.category}</p><h1>{article.title}</h1><p className="intro">{article.deck}</p>
        <div className="article-copy">{article.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      </article>
      <div className="editorial-footer">
        {related && <p><span className="meta">SIGUE LEYENDO</span><br /><Link className="textlink" href={`/cuaderno/${related.id}`}>{related.title}</Link></p>}
        <p><Link className="textlink" href="/#ingredientes">Consultar una etiqueta</Link></p>
      </div>
    </main></>
}
