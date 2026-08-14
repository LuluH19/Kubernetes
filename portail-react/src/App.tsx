import { useEffect, useState } from 'react'
import { Sidebar } from './components/Sidebar.tsx'
import { Topbar } from './components/Topbar.tsx'
import { IDS_SECTIONS } from './data/nav.ts'
import { useScrollSpy } from './hooks/useScrollSpy.ts'
import { useTheme } from './hooks/useTheme.ts'
import { Architecture } from './sections/Architecture.tsx'
import { Avantages } from './sections/Avantages.tsx'
import { Catalogue } from './sections/Catalogue.tsx'
import { Hero } from './sections/Hero.tsx'
import { Kubectl } from './sections/Kubectl.tsx'
import { Manifests } from './sections/Manifests.tsx'
import { Parcours } from './sections/Parcours.tsx'
import { Probleme } from './sections/Probleme.tsx'
import { Quiz } from './sections/Quiz.tsx'
import { Ressources } from './sections/Ressources.tsx'
import { Limites, Usages } from './sections/Usages.tsx'
import './styles/app.css'

export function App() {
  const { theme, basculer } = useTheme()
  const [menuOuvert, setMenuOuvert] = useState(false)
  const actif = useScrollSpy(IDS_SECTIONS)

  // Menu mobile : Echap ferme, et le corps de page ne defile plus derriere.
  // L'ancien portail n'offrait que le clic sur un lien pour en sortir.
  useEffect(() => {
    if (!menuOuvert) return

    function auClavier(evenement: KeyboardEvent): void {
      if (evenement.key === 'Escape') setMenuOuvert(false)
    }

    const overflowInitial = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', auClavier)

    return () => {
      document.body.style.overflow = overflowInitial
      window.removeEventListener('keydown', auClavier)
    }
  }, [menuOuvert])

  return (
    <>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>

      <Topbar
        theme={theme}
        onBasculerTheme={basculer}
        menuOuvert={menuOuvert}
        onBasculerMenu={() => setMenuOuvert((ouvert) => !ouvert)}
      />

      <div className="layout">
        <Sidebar actif={actif} ouvert={menuOuvert} onFermer={() => setMenuOuvert(false)} />

        {menuOuvert ? (
          <button
            type="button"
            className="scrim"
            aria-label="Fermer le menu"
            onClick={() => setMenuOuvert(false)}
          />
        ) : null}

        <main className="content" id="contenu">
          <div className="wrap">
            <Hero />
            <Probleme />
            <Avantages />
            <Architecture />
            <Catalogue />
            <Usages />
            <Kubectl />
            <Manifests />
            <Parcours />
            <Quiz />
            <Limites />
            <Ressources />

            <footer>
              <div className="links">
                <a href="#accueil">Retour en haut</a>
                <a href="https://kubernetes.io" target="_blank" rel="noopener noreferrer">
                  kubernetes.io
                </a>
                <a href="https://www.cncf.io" target="_blank" rel="noopener noreferrer">
                  CNCF
                </a>
              </div>
              <p style={{ margin: 0 }}>
                Portail d&apos;apprentissage Kubernetes, Terraform et Ansible : page
                statique, aucune dependance externe, fonctionne hors ligne. Les
                manifests Kubernetes d&apos;exemple se trouvent dans{' '}
                <code>manifests/</code>.
              </p>
            </footer>
          </div>
        </main>
      </div>
    </>
  )
}
