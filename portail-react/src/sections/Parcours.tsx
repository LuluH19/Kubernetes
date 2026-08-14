import { useId } from 'react'
import { Section } from '../components/Section.tsx'
import { ETAPES } from '../data/roadmap.ts'
import { useLocalStorage } from '../hooks/useLocalStorage.ts'

type Progression = Record<string, boolean>

/** La cle k8s-progress existe deja : un lecteur qui avait coche des etapes
    dans l'ancien portail les retrouve ici. */
function estProgression(brut: unknown): brut is Progression {
  if (typeof brut !== 'object' || brut === null || Array.isArray(brut)) return false
  return Object.values(brut).every((valeur) => typeof valeur === 'boolean')
}

export function Parcours() {
  const [progression, setProgression] = useLocalStorage<Progression>(
    'k8s-progress',
    {},
    estProgression,
  )
  const prefixe = useId()

  const faites = ETAPES.filter((etape) => progression[etape.id] === true).length
  const pourcentage = Math.round((faites / ETAPES.length) * 100)

  function basculer(id: string): void {
    setProgression({ ...progression, [id]: progression[id] !== true })
  }

  return (
    <Section
      id="parcours"
      surtitre="08 · Passage a la pratique"
      titre="Feuille de route en 12 etapes"
      chapeau="De zero a autonome. Cochez au fur et a mesure : votre progression est enregistree dans ce navigateur."
    >
      <div className="progress-head">
        <span className="progress-label">
          {faites === ETAPES.length
            ? `Parcours termine, les ${ETAPES.length} etapes sont faites.`
            : `${faites} etape${faites > 1 ? 's' : ''} sur ${ETAPES.length}.`}
        </span>
        {faites > 0 ? (
          <button type="button" className="btn-link" onClick={() => setProgression({})}>
            Tout decocher
          </button>
        ) : null}
      </div>

      <div
        className="progress-bar"
        role="progressbar"
        aria-valuenow={faites}
        aria-valuemin={0}
        aria-valuemax={ETAPES.length}
        aria-valuetext={`${faites} etapes sur ${ETAPES.length}`}
        aria-label="Progression dans la feuille de route"
      >
        <i style={{ width: `${pourcentage}%` }} />
      </div>

      <ol className="roadmap">
        {ETAPES.map((etape) => {
          const faite = progression[etape.id] === true
          return (
            <li className="step" key={etape.id} data-fait={faite}>
              {/* Le <label> enveloppe la case : la ligne entiere devient
                  cliquable ET la case recoit enfin un nom accessible.
                  Les 12 cases de l'ancien portail n'en avaient aucun. */}
              <label className="step-label" htmlFor={`${prefixe}-${etape.id}`}>
                <input
                  id={`${prefixe}-${etape.id}`}
                  type="checkbox"
                  checked={faite}
                  onChange={() => basculer(etape.id)}
                />
                <div>
                  <span className="lvl">{etape.niveau}</span>
                  <h3>{etape.titre}</h3>
                  <p>{etape.texte}</p>
                </div>
              </label>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
