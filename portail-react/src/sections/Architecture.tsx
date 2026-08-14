import { CodeBlock } from '../components/CodeBlock.tsx'
import { Scroller } from '../components/Scroller.tsx'
import { Section } from '../components/Section.tsx'
import {
  AGENTS_NOEUD,
  MECANISME_ANSIBLE,
  MECANISME_TERRAFORM,
  NOEUDS,
  PLAN_CONTROLE,
  TRAJET_ANSIBLE,
  TRAJET_APPLY,
  TRAJET_TERRAFORM,
} from '../data/architecture.ts'
import type { Composant } from '../types/content.ts'

function BlocMecanisme({ composants }: { readonly composants: readonly Composant[] }) {
  return (
    <div className="diagram" style={{ marginTop: 16 }}>
      <div className="plane">
        <div className="boxes">
          {composants.map((composant) => (
            <div className="box" key={composant.nom}>
              <b>{composant.nom}</b>
              <span>{composant.role}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Architecture() {
  return (
    <Section
      id="architecture"
      surtitre="03 · Sous le capot"
      titre="Le bon modele mental du trio"
      chapeau={
        <>
          <strong>Terraform</strong> construit la base : reseaux, machines,
          disques, comptes et ressources cloud. <strong>Ansible</strong> la
          configure : paquets, utilisateurs, services, fichiers et secrets.{' '}
          <strong>Kubernetes</strong> prend ensuite la charge applicative et la
          maintient sur ce socle, en corrigeant les ecarts entre l&apos;etat des
          conteneurs et l&apos;etat desire.
        </>
      }
    >
      <Scroller>
        <div className="diagram">
          <div className="plane control">
            <div className="plane-title">Plan de controle : le cerveau</div>
            <div className="boxes">
              {PLAN_CONTROLE.map((composant) => (
                <div className="box" key={composant.nom}>
                  <b>{composant.nom}</b>
                  <span>{composant.role}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="flow-arrow">
            l&apos;etat desire descend, l&apos;etat reel remonte
          </p>

          <div className="plane workers">
            <div className="plane-title">Noeuds de travail : les muscles</div>
            <div className="boxes" style={{ marginBottom: 10 }}>
              {AGENTS_NOEUD.map((composant) => (
                <div className="box" key={composant.nom}>
                  <b>{composant.nom}</b>
                  <span>{composant.role}</span>
                </div>
              ))}
            </div>
            <div className="boxes">
              {NOEUDS.map((noeud) => (
                <div className="node-card" key={noeud.nom}>
                  <b>{noeud.nom}</b>
                  <span className="cap">{noeud.capacite}</span>
                  <div className="pods">
                    {noeud.pods.map((pod) => (
                      <span className="pod-chip" key={pod}>
                        {pod}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Scroller>

      <h3 style={{ marginTop: 28 }}>
        Le trajet d&apos;un <code>kubectl apply</code>, etape par etape
      </h3>
      <p style={{ marginTop: 12 }}>
        En pratique, le flux standard est : Terraform cree l&apos;infrastructure,
        Ansible la met en conformite, puis Kubernetes remplit le cluster avec des
        applications et les maintient en etat.
      </p>
      <CodeBlock code={TRAJET_APPLY} langage="shell" />

      <h3 style={{ marginTop: 28 }}>Terraform : le mecanisme</h3>
      <p style={{ marginTop: 12 }}>
        Terraform ne pousse jamais de changement au hasard : il compare toujours le
        code a un etat connu avant d&apos;agir.
      </p>
      <BlocMecanisme composants={MECANISME_TERRAFORM} />
      <p style={{ marginTop: 16 }}>
        Le trajet d&apos;un <code>terraform apply</code>, etape par etape
      </p>
      <CodeBlock code={TRAJET_TERRAFORM} langage="shell" />

      <h3 style={{ marginTop: 28 }}>Ansible : le mecanisme</h3>
      <p style={{ marginTop: 12 }}>
        Ansible ne compare rien en continu : il execute une liste de taches, une
        fois, au moment ou on le lance.
      </p>
      <BlocMecanisme composants={MECANISME_ANSIBLE} />
      <p style={{ marginTop: 16 }}>
        Le trajet d&apos;un <code>ansible-playbook</code>, etape par etape
      </p>
      <CodeBlock code={TRAJET_ANSIBLE} langage="shell" />
    </Section>
  )
}
