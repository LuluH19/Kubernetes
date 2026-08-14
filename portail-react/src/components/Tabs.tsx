import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

export interface Onglet {
  readonly id: string
  readonly libelle: string
  readonly contenu: ReactNode
}

interface Props {
  /** Nom du parametre d'URL, pour qu'un onglet precis soit partageable. */
  readonly parametre: string
  readonly onglets: readonly Onglet[]
  readonly etiquette: string
}

function idInitial(parametre: string, onglets: readonly Onglet[]): string {
  const secours = onglets[0]?.id ?? ''
  try {
    const demande = new URL(window.location.href).searchParams.get(parametre)
    return onglets.some((o) => o.id === demande) ? (demande as string) : secours
  } catch {
    return secours
  }
}

/**
 * Motif ARIA complet : role tablist / tab / tabpanel, aria-selected, tabindex
 * mobile, navigation par fleches. L'ancien portail n'avait aucun de ces
 * attributs : au clavier il fallait tabuler a travers chaque onglet, et un
 * lecteur d'ecran ne voyait que des boutons sans lien avec le contenu.
 */
export function Tabs({ parametre, onglets, etiquette }: Props) {
  const [actif, setActif] = useState<string>(() => idInitial(parametre, onglets))
  const prefixe = useId()
  const refs = useRef<Map<string, HTMLButtonElement>>(new Map())

  useEffect(() => {
    try {
      const url = new URL(window.location.href)
      if (actif === onglets[0]?.id) url.searchParams.delete(parametre)
      else url.searchParams.set(parametre, actif)
      window.history.replaceState(null, '', url)
    } catch {
      // URL non manipulable : l'onglet fonctionne, il n'est juste pas partageable.
    }
  }, [actif, parametre, onglets])

  function selectionner(index: number): void {
    const cible = onglets[index]
    if (!cible) return
    setActif(cible.id)
    refs.current.get(cible.id)?.focus()
  }

  function auClavier(evenement: React.KeyboardEvent<HTMLDivElement>): void {
    const courant = onglets.findIndex((o) => o.id === actif)
    if (courant === -1) return

    switch (evenement.key) {
      case 'ArrowRight':
        evenement.preventDefault()
        selectionner((courant + 1) % onglets.length)
        break
      case 'ArrowLeft':
        evenement.preventDefault()
        selectionner((courant - 1 + onglets.length) % onglets.length)
        break
      case 'Home':
        evenement.preventDefault()
        selectionner(0)
        break
      case 'End':
        evenement.preventDefault()
        selectionner(onglets.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div>
      <div className="tabs" role="tablist" aria-label={etiquette} onKeyDown={auClavier}>
        {onglets.map((onglet) => {
          const selectionne = onglet.id === actif
          return (
            <button
              key={onglet.id}
              type="button"
              className="tab"
              role="tab"
              id={`${prefixe}-tab-${onglet.id}`}
              aria-selected={selectionne}
              aria-controls={`${prefixe}-panel-${onglet.id}`}
              tabIndex={selectionne ? 0 : -1}
              ref={(element) => {
                if (element) refs.current.set(onglet.id, element)
                else refs.current.delete(onglet.id)
              }}
              onClick={() => setActif(onglet.id)}
            >
              {onglet.libelle}
            </button>
          )
        })}
      </div>

      {onglets.map((onglet) =>
        onglet.id === actif ? (
          <div
            key={onglet.id}
            className="tabpanel"
            role="tabpanel"
            id={`${prefixe}-panel-${onglet.id}`}
            aria-labelledby={`${prefixe}-tab-${onglet.id}`}
            tabIndex={0}
          >
            {onglet.contenu}
          </div>
        ) : null,
      )}
    </div>
  )
}
