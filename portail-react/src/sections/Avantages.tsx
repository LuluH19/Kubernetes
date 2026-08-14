import { Section } from '../components/Section.tsx'
import { AVANTAGES, POURQUOI_AUTRES_OUTILS } from '../data/advantages.ts'
import type { Avantage } from '../types/content.ts'

function GrilleAvantages({ avantages }: { readonly avantages: readonly Avantage[] }) {
  return (
    <div className="grid grid-2">
      {avantages.map((avantage) => (
        <article className="card" key={avantage.id}>
          <h3>
            <span className="ico" aria-hidden="true">
              {avantage.icone}
            </span>
            {avantage.titre}
          </h3>
          {avantage.paragraphes.map((texte) => (
            <p key={texte}>{texte}</p>
          ))}
          <span className="gain">{avantage.gain}</span>
        </article>
      ))}
    </div>
  )
}

export function Avantages() {
  return (
    <Section
      id="avantages"
      surtitre="02 · Le coeur du sujet"
      titre="Les 12 avantages du trio"
      chapeau="Chaque avantage est indique avec son benefice mesurable et le mecanisme qui le rend possible, qu'il s'agisse d'infrastructure, de configuration ou d'orchestration applicative."
    >
      <GrilleAvantages avantages={AVANTAGES} />

      <h3 style={{ marginTop: 28 }}>Pourquoi ajouter Terraform et Ansible au trio</h3>
      <p style={{ marginTop: 12 }}>
        Les 12 avantages ci-dessus portent surtout sur la charge applicative.
        Voici ce que Terraform et Ansible apportent chacun en propre, avant meme
        que Kubernetes entre en jeu.
      </p>
      <div style={{ marginTop: 16 }}>
        <GrilleAvantages avantages={POURQUOI_AUTRES_OUTILS} />
      </div>
    </Section>
  )
}
