import { CodeBlock } from '../components/CodeBlock.tsx'
import { Note, Section } from '../components/Section.tsx'
import { RESSOURCES } from '../data/resources.ts'

const COMMANDE_IDE = `# Depuis la racine du depot
./ide/demarrer.sh

# Cree le cluster kind si besoin, puis ouvre VS Code dans le navigateur
# sur http://localhost:8080, avec kubectl, terraform et ansible deja
# installes et connectes au cluster local.

# Pour arreter :
./ide/arreter.sh`

export function Ressources() {
  return (
    <Section id="ressources" surtitre="11 · Pour aller plus loin" titre="Ressources selectionnees">
      <h3>Poste de travail local : VS Code dans le navigateur</h3>
      <p style={{ marginTop: 12 }}>
        Un conteneur Docker (code-server) avec <code>kubectl</code>,{' '}
        <code>terraform</code> et <code>ansible</code> deja installes, place
        sur le meme reseau Docker que le cluster kind : <code>kubectl</code>{' '}
        y fonctionne sans configuration a ajouter. Le dossier <code>ide/</code>{' '}
        contient le Dockerfile et le detail. Les dossiers{' '}
        <code>terraform/</code> et <code>ansible/</code> a la racine du
        depot contiennent des exemples reellement applicables depuis ce
        poste de travail.
      </p>
      <CodeBlock code={COMMANDE_IDE} langage="shell" />
      <div style={{ marginTop: 16 }}>
        <Note>
          Necessite Docker Desktop. Le service n&apos;ecoute que sur{' '}
          <code>127.0.0.1</code> : pas joignable depuis le reseau local. Le
          mot de passe est genere au premier lancement et reste stable
          d&apos;un redemarrage a l&apos;autre.
        </Note>
      </div>

      <h3 style={{ marginTop: 28 }}>Liens selectionnes</h3>
      <div className="grid grid-3" style={{ marginTop: 12 }}>
        {RESSOURCES.map((groupe) => (
          <article className="card" key={groupe.id}>
            <h3>
              <span className="ico" aria-hidden="true">
                {groupe.icone}
              </span>
              {groupe.titre}
            </h3>
            {groupe.liens.map((lien) => (
              <p key={lien.texte}>
                {lien.url ? (
                  <a href={lien.url} target="_blank" rel="noopener noreferrer">
                    {lien.texte}
                  </a>
                ) : (
                  lien.texte
                )}
              </p>
            ))}
          </article>
        ))}
      </div>
    </Section>
  )
}
