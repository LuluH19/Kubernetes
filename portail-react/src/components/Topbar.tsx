import type { Theme } from '../hooks/useTheme.ts'

interface Props {
  readonly theme: Theme
  readonly onBasculerTheme: () => void
  readonly menuOuvert: boolean
  readonly onBasculerMenu: () => void
}

export function Topbar({ theme, onBasculerTheme, menuOuvert, onBasculerMenu }: Props) {
  const versClair = theme === 'dark'

  return (
    <header className="topbar">
      <button
        type="button"
        className="icon-btn menu-btn"
        onClick={onBasculerMenu}
        aria-expanded={menuOuvert}
        aria-controls="navigation-portail"
        aria-label={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
      >
        {/* L'icone reflete l'etat : hamburger ferme, croix ouvert. */}
        {menuOuvert ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        )}
      </button>

      <a className="brand" href="#accueil">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l8.5 4v9L12 19.5 3.5 15.5v-9z" />
          <circle cx="12" cy="11" r="3" fill="var(--accent)" stroke="none" />
          <path d="M12 2.5v5M20.5 6.5l-5.7 3.2M20.5 15.5l-5.9-2.3M12 19.5v-5.4M3.5 15.5l5.9-2.3M3.5 6.5l5.7 3.2" />
        </svg>
        <span>
          Portail Kubernetes
          <small>Apprendre par la pratique</small>
        </span>
      </a>

      <div className="topbar-spacer" />

      <button
        type="button"
        className="icon-btn"
        onClick={onBasculerTheme}
        aria-label={versClair ? 'Passer au theme clair' : 'Passer au theme sombre'}
      >
        {/* L'icone annonce la destination, pas l'etat courant. */}
        {versClair ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" />
          </svg>
        )}
      </button>
    </header>
  )
}
