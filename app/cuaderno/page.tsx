import type { Metadata } from "next"
import Link from "next/link"
import content from "@/components/ciclo-2027.json"

export const metadata: Metadata = {
  title: "Cuaderno Sefirots | Cosmética artesanal",
  description: "Lee sobre cosmética artesanal, etiquetas y cuidado facial y corporal, en el blog de Sefirots.",
}

export default function CuadernoPage() {
  return <><div className="editorial-nav"><Link className="wordmark" href="/">SEFIROTS</Link></div>
    <main className="editorial-shell">
      <p className="eyebrow">EL BLOG DE LA CASA</p>
      <h1>Cuaderno Sefirots</h1>
      <p className="intro">Una lectura a la vez: qué dice una etiqueta, cómo comparar formatos y qué preguntar antes de elegir.</p>
      <div className="editorial-grid">{content.articles.map((article) => <article className="editorial-card" key={article.id}>
        <span className="meta">{article.category}</span><h3><Link href={`/cuaderno/${article.id}`}>{article.title}</Link></h3><p>{article.deck}</p>
      </article>)}</div>
      <div className="editorial-footer"><Link className="textlink" href="/#coleccion">Volver a la colección</Link></div>
    </main></>
}
