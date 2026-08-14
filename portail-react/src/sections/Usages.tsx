import { Note, Section } from '../components/Section.tsx'
import { LIMITES, USAGES } from '../data/usages.ts'

export function Usages() {
  return (
    <Section
      id="usages"
      surtitre="05 · Applications concretes"
      titre="Ce que vous pouvez reellement faire avec le trio"
      chapeau="Terraform cree la base, Ansible configure le terrain, Kubernetes maintient les applications. Cette separation permet de faire grandir un environnement sans le casser en production."
    >
      <div className="grid grid-2">
        {USAGES.map((usage) => (
          <article className="card" key={usage.id}>
            <h3>
              <span className="ico" aria-hidden="true">
                {usage.icone}
              </span>
              {usage.titre}
            </h3>
            <p>{usage.texte}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function Limites() {
  return (
    <Section
      id="limites"
      surtitre="10 · Honnetete"
      titre="Ce que chaque outil ne fait pas, et ou ca coince"
      chapeau="Un portail qui ne presenterait que les avantages serait une brochure. Voici les contreparties reelles de Kubernetes, Terraform et Ansible, a peser avant d'adopter."
    >
      <div className="grid grid-2">
        {LIMITES.map((limite) => (
          <article className="card" key={limite.id}>
            <h3>
              <span className="ico" aria-hidden="true">
                {limite.icone}
              </span>
              {limite.titre}
            </h3>
            <p>{limite.texte}</p>
          </article>
        ))}
      </div>

      <div style={{ marginTop: 18 }}>
        <Note>
          <b>Le bon reflexe :</b> commencez par la bonne couche. Terraform cree la
          base, Ansible configure les machines et Kubernetes vient ensuite porter
          les applications. N&apos;ajoutez maillage de services, operateurs et
          multi-cluster que lorsqu&apos;un probleme concret l&apos;exige. La complexite
          prematuree est le principal echec des projets platform.
        </Note>
      </div>
    </Section>
  )
}
