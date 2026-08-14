import { CodeBlock } from '../components/CodeBlock.tsx'
import { Note, Section } from '../components/Section.tsx'
import { Tabs, type Onglet } from '../components/Tabs.tsx'
import { EXEMPLES } from '../data/manifests.ts'

export function Manifests() {
  const onglets: Onglet[] = EXEMPLES.map((exemple) => ({
    id: exemple.id,
    libelle: exemple.libelle,
    contenu: (
      <>
        <p>{exemple.intro}</p>
        <CodeBlock code={exemple.code} langage={exemple.langage} />
        {exemple.note ? <Note ton={exemple.note.ton}>{exemple.note.texte}</Note> : null}
      </>
    ),
  }))

  return (
    <Section
      id="manifests"
      surtitre="07 · A la manoeuvre"
      titre="Exemples commentes du trio"
      chapeau={
        <>
          Les six manifests Kubernetes sont aussi presents dans le dossier{' '}
          <code>manifests/</code>, prets a etre appliques sur le cluster local.
          Les exemples Terraform et Ansible ci-dessous illustrent la syntaxe sur
          un cas realiste (cloud, serveur distant) ; des equivalents reellement
          applicables, sans compte cloud ni machine distante, vivent dans{' '}
          <code>terraform/</code> et <code>ansible/</code> a la racine du
          depot (voir la section Ressources).
        </>
      }
    >
      <Tabs parametre="manifest" onglets={onglets} etiquette="Exemples commentes" />
    </Section>
  )
}
