import { Fragment, useRef, useState } from 'react'
import { colorer, type Langage } from './highlight.ts'

type Etat = 'repos' | 'ok' | 'echec'

const LIBELLE: Record<Etat, string> = {
  repos: 'Copier',
  ok: 'Copie',
  echec: 'Echec',
}

interface Props {
  readonly code: string
  readonly langage: Langage
}

export function CodeBlock({ code, langage }: Props) {
  const [etat, setEtat] = useState<Etat>('repos')
  const minuteur = useRef<number | null>(null)

  const jetons = colorer(code, langage)

  function reinitialiserPlusTard(): void {
    if (minuteur.current !== null) window.clearTimeout(minuteur.current)
    minuteur.current = window.setTimeout(() => setEtat('repos'), 2200)
  }

  async function copier(): Promise<void> {
    try {
      await navigator.clipboard.writeText(code)
      setEtat('ok')
    } catch {
      // Le presse-papier est refuse hors contexte securise (Firefox en file://).
      // L'ancien portail n'avait pas de .catch() : le bouton ne faisait rien,
      // sans message.
      setEtat('echec')
    }
    reinitialiserPlusTard()
  }

  return (
    <div className="codeblock">
      <pre>
        <code>
          {jetons.map((jeton) =>
            jeton.classe === null ? (
              <Fragment key={jeton.cle}>{jeton.texte}</Fragment>
            ) : (
              <span key={jeton.cle} className={jeton.classe}>
                {jeton.texte}
              </span>
            ),
          )}
        </code>
      </pre>
      <button
        type="button"
        className="copy-btn"
        data-etat={etat}
        onClick={() => void copier()}
        aria-label={
          etat === 'echec'
            ? 'La copie a echoue, selectionnez le texte manuellement'
            : 'Copier ce bloc de code'
        }
      >
        {LIBELLE[etat]}
      </button>
    </div>
  )
}
