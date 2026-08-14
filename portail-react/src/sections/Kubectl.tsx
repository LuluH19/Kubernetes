import { CodeBlock } from '../components/CodeBlock.tsx'
import { Scroller } from '../components/Scroller.tsx'
import { Note, Section } from '../components/Section.tsx'
import { Tabs, type Onglet } from '../components/Tabs.tsx'
import { DEMARRAGE_LOCAL, ONGLETS_KUBECTL } from '../data/kubectl.ts'

export function Kubectl() {
  const onglets: Onglet[] = ONGLETS_KUBECTL.map((groupe) => ({
    id: groupe.id,
    libelle: groupe.libelle,
    contenu: (
      <>
        <Scroller>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th scope="col">Commande</th>
                  <th scope="col">Ce qu&apos;elle fait</th>
                </tr>
              </thead>
              <tbody>
                {groupe.commandes.map((entree) => (
                  <tr key={entree.commande}>
                    <td>
                      <code>{entree.commande}</code>
                    </td>
                    <td>{entree.effet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Scroller>
        {groupe.note ? (
          <div style={{ marginTop: 16 }}>
            <Note ton={groupe.note.ton}>{groupe.note.texte}</Note>
          </div>
        ) : null}
      </>
    ),
  }))

  return (
    <Section
      id="kubectl"
      surtitre="06 · Le terrain"
      titre="Les commandes kubectl a connaitre"
      chapeau={
        <>
          <code>kubectl</code> est deja installe sur cette machine. Ces commandes
          couvrent l&apos;essentiel du travail quotidien.
        </>
      }
    >
      <Tabs parametre="kubectl" onglets={onglets} etiquette="Familles de commandes kubectl" />

      <h3 style={{ marginTop: 28 }}>Demarrer un cluster local en trois commandes</h3>
      <CodeBlock code={DEMARRAGE_LOCAL} langage="shell" />
    </Section>
  )
}
