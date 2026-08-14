import { useId, useState } from 'react'
import { Section } from '../components/Section.tsx'
import { OBJETS } from '../data/objects.ts'
import { LIBELLE_CATEGORIE, type Categorie } from '../types/content.ts'

type Filtre = Categorie | 'tous'

const FILTRES: readonly { readonly id: Filtre; readonly libelle: string }[] = [
  { id: 'tous', libelle: 'Tous' },
  { id: 'workload', libelle: 'Charges' },
  { id: 'reseau', libelle: 'Reseau' },
  { id: 'config', libelle: 'Configuration' },
  { id: 'stockage', libelle: 'Stockage' },
  { id: 'securite', libelle: 'Securite' },
  { id: 'scaling', libelle: "Mise a l'echelle" },
]

export function Catalogue() {
  const [recherche, setRecherche] = useState('')
  const [categorie, setCategorie] = useState<Filtre>('tous')
  const idRecherche = useId()

  // Etat derive, calcule pendant le rendu. Jamais un useState synchronise par
  // un useEffect : ce serait une copie a maintenir, donc une source de bugs.
  const terme = recherche.trim().toLowerCase()
  const resultats = OBJETS.filter((objet) => {
    const bonneCategorie = categorie === 'tous' || objet.categorie === categorie
    const correspond =
      terme === '' || `${objet.nom} ${objet.description}`.toLowerCase().includes(terme)
    return bonneCategorie && correspond
  })

  const filtreActif = FILTRES.find((f) => f.id === categorie)
  const filtreEnCause = categorie !== 'tous'

  function toutReinitialiser(): void {
    setRecherche('')
    setCategorie('tous')
  }

  return (
    <Section
      id="objets"
      surtitre="04 · Vocabulaire"
      titre="Catalogue des objets Kubernetes"
      chapeau="Les briques que vous manipulerez au quotidien. Filtrez par categorie ou cherchez un terme precis."
    >
      <div className="filterbar">
        <label className="search" htmlFor={idRecherche}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            id={idRecherche}
            type="search"
            value={recherche}
            onChange={(evenement) => setRecherche(evenement.target.value)}
            placeholder="Chercher : autoscaler, secret, volume"
            autoComplete="off"
            aria-label="Chercher un objet Kubernetes"
          />
        </label>

        <div className="chips">
          {FILTRES.map((filtre) => (
            <button
              key={filtre.id}
              type="button"
              className="chip"
              aria-pressed={filtre.id === categorie}
              onClick={() => setCategorie(filtre.id)}
            >
              {filtre.libelle}
            </button>
          ))}
        </div>

        {/* aria-live : un lecteur d'ecran apprend que le nombre a change. */}
        <span className="count" role="status" aria-live="polite">
          {resultats.length === OBJETS.length
            ? `${OBJETS.length} objets`
            : `${resultats.length} sur ${OBJETS.length}`}
        </span>
      </div>

      {resultats.length === 0 ? (
        <div className="empty">
          {/* L'etat vide nomme la cause reelle et offre la sortie.
              L'ancien message accusait la recherche, alors que le filtre de
              categorie est le coupable le plus frequent. */}
          <p>
            Aucun objet{terme !== '' ? ` pour "${recherche.trim()}"` : ''}
            {filtreEnCause ? ` dans la categorie ${filtreActif?.libelle ?? ''}` : ''}.
          </p>
          <button type="button" className="btn btn-ghost" onClick={toutReinitialiser}>
            {filtreEnCause ? 'Chercher dans toutes les categories' : 'Effacer la recherche'}
          </button>
        </div>
      ) : (
        <div className="obj-grid">
          {resultats.map((objet) => (
            <article className="obj" key={objet.id}>
              <div className="obj-head">
                <b>{objet.nom}</b>
                <span className={`tag tag-${objet.categorie}`}>
                  {LIBELLE_CATEGORIE[objet.categorie]}
                </span>
              </div>
              <p>{objet.description}</p>
              <code className="obj-cmd">$ {objet.commande}</code>
            </article>
          ))}
        </div>
      )}
    </Section>
  )
}
