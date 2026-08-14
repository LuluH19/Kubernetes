import { Note, Section } from '../components/Section.tsx'

const SANS = [
  'Un serveur meurt a 3 h du matin, quelqu un se leve.',
  'Le deploiement est un script fragile, different sur chaque environnement.',
  'Le pic de trafic du lundi arrive, on a surdimensionne toute la semaine au cas ou.',
  'Les IP sont ecrites en dur dans les fichiers de configuration.',
  "Le retour arriere consiste a retrouver l'ancienne version, et a esperer.",
  'Chaque serveur a derive : personne ne sait ce qui tourne exactement ou.',
] as const

const AVEC = [
  'Un noeud meurt, les Pods sont replanifies ailleurs en quelques secondes, sans reveiller personne.',
  'Le deploiement est un fichier YAML versionne dans Git, identique partout.',
  'Le trafic monte, le nombre de repliques suit, puis redescend et libere les ressources.',
  'Les services se decouvrent par un nom DNS stable.',
  'Le retour arriere est une seule commande, progressive et sans interruption.',
  "L'etat desire est decrit une fois ; le cluster s'y conforme en continu.",
] as const

export function Probleme() {
  return (
    <Section
      id="probleme"
      surtitre="01 · Le point de depart"
      titre="Quel probleme chaque outil resout-il reellement ?"
      chapeau={
        <>
          Les conteneurs, l&apos;infrastructure et les machines ne demandent pas le
          meme type de solution. Terraform vise l&apos;etat de l&apos;infrastructure,
          Ansible la repetition des taches de configuration et Kubernetes le maintien
          de l&apos;etat des applications conteneurisées. Les trois sont utiles, mais
          ils corrigent des problemes differents.
        </>
      }
    >
      <div className="compare">
        <div className="compare-col before">
          <h3>🔧 Sans outils specialises</h3>
          <ul>
            {SANS.map((ligne) => (
              <li key={ligne}>{ligne}</li>
            ))}
          </ul>
        </div>
        <div className="compare-col after">
          <h3>🧭 Avec le trio</h3>
          <ul>
            {AVEC.map((ligne) => (
              <li key={ligne}>{ligne}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <Note>
          <b>L&apos;idee centrale :</b> le vrai decoupage n&apos;est pas entre outils
          « compliques », mais entre <em>infrastructure</em>, <em>configuration</em>
          et <em>orchestration d&apos;applications</em>. Terraform decrit l&apos;etat
          de la plateforme, Ansible applique des taches de maniere idempotente et
          Kubernetes compare en boucle l&apos;etat reel a l&apos;etat desire.
        </Note>
      </div>
    </Section>
  )
}
