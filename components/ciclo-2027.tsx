"use client"

import Link from "next/link"
import { useState, type ReactNode } from "react"
import content from "./ciclo-2027.json"

const phone = "525530702640"
const community = "https://chat.whatsapp.com/LU5aL6bQk69F0ui8vBzRiI?s=cl&p=a&iam=2"
const categories = ["Todas", "Rostro", "Cuerpo", "Botánica"] as const
type Category = (typeof categories)[number]
const ask = "Hola, Sefirots. Quisiera conocer el catálogo y cómo hacer un pedido."

function WhatsApp({ children, message = ask, className = "button" }: {
  children: ReactNode; message?: string; className?: string
}) {
  return <a className={className} href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">{children}</a>
}

export function Ciclo2027() {
  const [category, setCategory] = useState<Category>("Todas")
  const visible = content.products.filter((item) => category === "Todas" || item.category === category)

  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header>
        <a className="wordmark" href="#inicio" aria-label="Sefirots, inicio">SEFIROTS</a>
        <nav aria-label="Navegación principal">
          <a href="#coleccion">Colección</a><a href="#ingredientes">Ingredientes</a>
          <a href="#cuaderno">Cuaderno</a><a href="#circulo">Comunidad</a>
        </nav>
        <WhatsApp className="header-wa">Pedidos por WhatsApp</WhatsApp>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">CASA MEXICANA DE COSMÉTICA ARTESANAL</p>
            <h1>El arte de <em>honrarte.</em></h1>
            <span className="edition">Ciclo 2027</span>
            <p className="intro">Cosmética artesanal de inspiración ancestral. Cuidados para el rostro y el cuerpo, elegidos por su textura, su gesto y lo que dice su etiqueta.</p>
            <div className="actions">
              <a className="button" href="#ritual">Descubrir la colección</a>
              <WhatsApp className="button light">Hablar por WhatsApp</WhatsApp>
            </div>
          </div>
          <div className="orb-stage" aria-hidden="true"><div className="rings"><div className="orb" /></div><span>LA ESFERA VERDE · FIRMA DE LA CASA</span></div>
        </section>

        <div className="ribbon"><span>Cuidado facial y corporal</span><span>Consulta la etiqueta</span><span>Pedidos por WhatsApp</span></div>

        <section className="wrap start" id="ritual" aria-labelledby="ritual-title">
          <div className="section-head"><div><p className="eyebrow">TU RITUAL, A TU RITMO</p><h2 id="ritual-title">¿Por dónde quieres empezar?</h2></div>
            <p>Elige qué quieres explorar. No necesitas dar tu nombre ni responder preguntas sobre tu piel.</p></div>
          <div className="start-options">
            <a href="#coleccion" onClick={() => setCategory("Rostro")}><strong>Cuidado facial</strong><span>Explora la colección de rostro.</span></a>
            <a href="#coleccion" onClick={() => setCategory("Cuerpo")}><strong>Cuidado corporal</strong><span>Conoce los formatos para el cuerpo.</span></a>
            <WhatsApp className="guidance" message="Hola, Sefirots. ¿Me orientan sobre las piezas, sus texturas y sus etiquetas?"><strong>Prefiero preguntar</strong><span>Te atendemos por WhatsApp.</span></WhatsApp>
          </div>
        </section>

        <section className="wrap" id="coleccion" aria-labelledby="coleccion-title">
          <div className="section-head"><div><p className="eyebrow">LA COLECCIÓN</p><h2 id="coleccion-title">Elige tu gesto.</h2></div>
            <p>Confirma la presentación, los ingredientes, el precio y la disponibilidad por WhatsApp antes de hacer tu pedido.</p></div>
          <div className="filters" role="group" aria-label="Filtrar colección">
            {categories.map((value) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>{value}</button>)}
          </div>
          <p className="meta" aria-live="polite">{visible.length === 1 ? "1 pieza" : `${visible.length} piezas`} en la colección</p>
          <div className="grid">{visible.map((item) => (
            <article className="product" data-pastel={item.pastel} key={item.name}>
              <span className="tag">{item.category}</span><span className="mini-orb" aria-hidden="true" />
              <h3>{item.name}</h3><p>{item.description}</p>
              <WhatsApp className="textlink" message={`Hola, Sefirots. Me interesa ${item.name}. ¿Me comparten la presentación, la etiqueta, el precio vigente y la disponibilidad?`}>Consultar y pedir por WhatsApp</WhatsApp>
            </article>
          ))}</div>
        </section>

        <section className="ingredients" id="ingredientes" aria-labelledby="ingredients-title">
          <div className="wrap split"><div><p className="eyebrow">BIBLIOTECA DE INGREDIENTES</p><h2 id="ingredients-title">Lee lo que eliges.</h2>
            <p className="intro">La inspiración botánica cuenta una historia. La etiqueta te dice qué contiene la presentación que vas a comprar.</p>
            <p>Por ahora, solicita por WhatsApp la lista de ingredientes de la pieza que te interesa. No sustituimos la lista completa por una selección de ingredientes destacados.</p>
            <WhatsApp className="textlink" message="Hola, Sefirots. ¿Me comparten la etiqueta vigente y la lista completa de ingredientes de esta presentación: ___?">Pedir la lista de ingredientes</WhatsApp>
          </div><dl className="index">
            <div><dt>Nombre y presentación</dt><dd>Revisa el nombre y el contenido neto en el envase.</dd></div>
            <div><dt>Lista de ingredientes</dt><dd>Consulta la lista de la presentación exacta; no todas las fórmulas son iguales.</dd></div>
            <div><dt>Modo de uso y precauciones</dt><dd>Sigue las indicaciones del envase.</dd></div>
            <div><dt>Lote</dt><dd>Conserva el dato para consultar por una pieza específica.</dd></div>
          </dl></div>
        </section>

        <section className="wrap blog" id="cuaderno" aria-labelledby="blog-title">
          <div className="section-head"><div><p className="eyebrow">EL BLOG DE LA CASA</p><h2 id="blog-title">Cuaderno Sefirots</h2></div>
            <p>Notas para entender una etiqueta y elegir con calma.</p></div>
          <div className="editorial-grid">{content.articles.map((article) => <article className="editorial-card" key={article.id} id={article.id}>
            <span className="meta">{article.category}</span><h3><Link href={`/cuaderno/${article.id}`}>{article.title}</Link></h3><p>{article.deck}</p>
          </article>)}</div>
          <div className="journal-action"><Link className="button light" href="/cuaderno">Ver el Cuaderno completo</Link></div>
        </section>

        <section className="community" id="circulo" aria-labelledby="community-title">
          <div className="wrap split"><div><p className="eyebrow">COMUNIDAD DE WHATSAPP</p><h2 id="community-title">Círculo Sefirots</h2><p className="subtitle">Belleza Consciente</p></div>
            <div><p className="intro">Una comunidad de cosmética funcional y consciente. Aquí compartimos lecturas de etiquetas, ideas de cuidado y novedades de la casa.</p>
              <a className="button light" href={community} target="_blank" rel="noopener noreferrer">Unirme al Círculo</a>
              <p className="note">Entrar es voluntario. En un grupo de WhatsApp otras personas pueden ver tu número. Para comprar, usa el chat privado de la tienda.</p></div></div>
        </section>

        <section className="wrap faq" id="pedidos" aria-labelledby="orders-title">
          <div><p className="eyebrow">ATENCIÓN DE LA CASA</p><h2 id="orders-title">Compra en una conversación.</h2><WhatsApp>Abrir WhatsApp</WhatsApp></div>
          <div>
            <details><summary>¿Cómo confirmo mi pedido?</summary><p>Indícanos la pieza y cantidad. Confirma existencias, precio total y forma de pago antes de pagar.</p></details>
            <details><summary>¿Cómo cotizo el envío?</summary><p>Indícanos primero tu código postal. Confirma el costo y el plazo de entrega en el chat.</p></details>
            <details><summary>¿Dónde consulto cambios o incidencias?</summary><p>Pide las condiciones aplicables antes de pagar. Si ya compraste, conserva la confirmación de pedido.</p></details>
          </div>
        </section>
        <section className="wrap other" aria-label="Otras líneas de Sefirots"><p className="eyebrow">LA CASA SEFIROTS</p><p>¿Buscas Beeha, esencias o Arindelle? <WhatsApp className="textlink" message="Hola, Sefirots. Quisiera consultar una pieza de Beeha, esencias o Arindelle.">Consulta disponibilidad por WhatsApp</WhatsApp>.</p></section>
      </main>

      <footer><div><a className="wordmark" href="#inicio">SEFIROTS</a><p>El arte de honrarte.</p></div>
        <div><a href="mailto:hola.sefirots@gmail.com">hola.sefirots@gmail.com</a><p><WhatsApp className="textlink">WhatsApp Business · +52 55 3070 2640</WhatsApp></p></div>
      </footer>
    </>
  )
}
