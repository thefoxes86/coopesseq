import { Link } from '@tanstack/react-router'
import { Fragment } from 'react'
import type { Para } from '#/data/site'

/**
 * Mostra i marcatori "Da rivedere" sui testi non definitivi.
 * Impostare a `false` per nasconderli tutti (es. in produzione).
 */
export const SHOW_REVIEW_NOTES = true

/**
 * Testo con formattazione minima:
 *  - **grassetto**
 *  - [etichetta](/percorso-interno) oppure [etichetta](https://...)
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*(.+)\*\*$/)
        if (bold) return <strong key={i} className="font-semibold text-ink">{bold[1]}</strong>
        const link = part.match(/^\[(.+)\]\((.+)\)$/)
        if (link) {
          const [, label, href] = link
          const cls = 'font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2 hover:text-brand-600'
          return href.startsWith('/') ? (
            <Link key={i} to={href} className={cls}>{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noreferrer" className={cls}>{label}</a>
          )
        }
        return <Fragment key={i}>{part}</Fragment>
      })}
    </>
  )
}

/** Etichetta "Da rivedere" con eventuale nota redazionale. */
export function ReviewLabel({ note }: { note?: string }) {
  if (!SHOW_REVIEW_NOTES) return null
  return (
    <span className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold not-italic">
      <span className="inline-flex items-center gap-1 rounded-full bg-accent-100 px-2.5 py-0.5 uppercase tracking-wider text-accent-700">
        <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
          <path d="M9.5 6C6.5 6 4 8.5 4 11.5V18h6v-6H7c0-1.7 1.3-3 3-3V6h-.5Zm9 0c-3 0-5.5 2.5-5.5 5.5V18h6v-6h-3c0-1.7 1.3-3 3-3V6h-.5Z" />
        </svg>
        Da rivedere
      </span>
      {note && <span className="text-accent-700">{note}</span>}
    </span>
  )
}

/** Un paragrafo: testo definitivo oppure citazione "da rivedere". */
export function Paragraph({ p, className }: { p: Para; className?: string }) {
  if (typeof p === 'string') {
    return <p className={className}><RichText text={p} /></p>
  }
  if (!SHOW_REVIEW_NOTES) {
    return p.text ? <p className={className}><RichText text={p.text} /></p> : null
  }
  return (
    <blockquote className={`rounded-r-xl border-l-4 border-dashed border-accent-400 bg-accent-50/70 py-3 pr-4 pl-5 ${className ?? ''}`}>
      <ReviewLabel note={p.review} />
      {p.text && (
        <p className="!mt-0">
          <RichText text={p.text} />
        </p>
      )}
    </blockquote>
  )
}

export function Prose({ items, className = '' }: { items: Para[]; className?: string }) {
  return (
    <div className={`prose-body ${className}`}>
      {items.map((p, i) => <Paragraph key={i} p={p} />)}
    </div>
  )
}

/** Avviso a inizio pagina quando l'intero contenuto è provvisorio. */
export function ReviewBanner({ note }: { note?: string }) {
  if (!SHOW_REVIEW_NOTES || !note) return null
  return (
    <div className="mb-8 rounded-2xl border-2 border-dashed border-accent-300 bg-accent-50 px-5 py-4">
      <ReviewLabel />
      <p className="text-sm text-accent-700">{note}</p>
    </div>
  )
}

/** Elenco puntato con spunte. */
export function CheckList({ items, wide = false }: { items: Para[]; wide?: boolean }) {
  return (
    <ul className={`grid gap-3 ${wide ? '' : 'sm:grid-cols-2'}`}>
      {items.map((pt, i) => (
        <li key={i} className="flex items-start gap-3 rounded-xl border border-line bg-white p-4">
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-600 text-white">
            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10" /></svg>
          </span>
          <span className="flex-1 leading-relaxed">
            {typeof pt === 'string' ? <RichText text={pt} /> : (
              <>
                {SHOW_REVIEW_NOTES && <ReviewLabel note={pt.review} />}
                <RichText text={pt.text} />
              </>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}
