import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * Enveloppe un contenu qui peut deborder horizontalement (tableaux larges,
 * diagramme) et signale visuellement qu'il reste du contenu a droite.
 *
 * Necessaire parce que macOS masque les barres de defilement par defaut :
 * sans indice, rien ne dit a l'utilisateur qu'il peut faire defiler.
 */
export function Scroller({ children }: { readonly children: ReactNode }) {
  const zone = useRef<HTMLDivElement>(null)
  const [deborde, setDeborde] = useState(false)

  useEffect(() => {
    const element = zone.current
    if (!element) return

    function mesurer(): void {
      if (!element) return
      const reste = element.scrollWidth - element.clientWidth - element.scrollLeft
      setDeborde(reste > 4)
    }

    mesurer()
    element.addEventListener('scroll', mesurer, { passive: true })

    const observateur = new ResizeObserver(mesurer)
    observateur.observe(element)

    return () => {
      element.removeEventListener('scroll', mesurer)
      observateur.disconnect()
    }
  }, [])

  return (
    <div className="scroller" data-deborde={deborde}>
      <div className="scroll-zone" ref={zone}>
        {children}
      </div>
    </div>
  )
}
