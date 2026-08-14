import { GROUPES_NAV } from '../data/nav.ts'

interface Props {
  readonly actif: string
  readonly ouvert: boolean
  readonly onFermer: () => void
}

export function Sidebar({ actif, ouvert, onFermer }: Props) {
  return (
    <nav
      className="sidebar"
      id="navigation-portail"
      data-ouvert={ouvert}
      aria-label="Sections du portail"
    >
      {GROUPES_NAV.map((groupe) => (
        <div className="nav-group" key={groupe.titre}>
          <div className="nav-group-title">{groupe.titre}</div>
          {groupe.entrees.map((entree) => (
            <a
              key={entree.id}
              className="nav-link"
              href={`#${entree.id}`}
              aria-current={entree.id === actif}
              onClick={onFermer}
            >
              <span className="n">{entree.numero}</span>
              {entree.libelle}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}
