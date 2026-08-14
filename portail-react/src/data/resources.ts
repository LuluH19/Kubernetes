import type { GroupeRessources } from '../types/content.ts'

export const RESSOURCES: readonly GroupeRessources[] = [
  {
    id: 'doc',
    icone: '📚',
    titre: 'Documentation',
    liens: [
      { texte: 'Documentation officielle Kubernetes (partiellement en francais)', url: 'https://kubernetes.io/fr/docs/home/' },
      { texte: 'Terraform docs : infrastructure as code', url: 'https://developer.hashicorp.com/terraform/docs' },
      { texte: 'Ansible docs : automatisation et configuration', url: 'https://docs.ansible.com/' },
      { texte: 'Aide-memoire kubectl officiel', url: 'https://kubernetes.io/docs/reference/kubectl/quick-reference/' },
    ],
  },
  {
    id: 'pratique',
    icone: '🧪',
    titre: 'Pratique gratuite',
    liens: [
      { texte: 'Killercoda : clusters jetables dans le navigateur', url: 'https://killercoda.com/' },
      { texte: 'kind : Kubernetes dans Docker, en local', url: 'https://kind.sigs.k8s.io/' },
      { texte: 'Terraform playground et modules d’exemple', url: 'https://developer.hashicorp.com/terraform/tutorials' },
      { texte: 'Ansible labs et playbooks d’exemple', url: 'https://docs.ansible.com/ansible/latest/user_guide/intro_getting_started.html' },
      { texte: 'Kubernetes the Hard Way : tout comprendre en le montant a la main', url: 'https://github.com/kelseyhightower/kubernetes-the-hard-way' },
    ],
  },
  {
    id: 'certifications',
    icone: '🎓',
    titre: 'Certifications',
    liens: [
      { texte: 'KCNA : decouverte, sans pratique.' },
      { texte: 'CKA : administration, 100 % pratique, la reference.' },
      { texte: "CKAD : developpement d'applications." },
      { texte: 'CKS : securite, necessite le CKA.' },
      { texte: 'Terraform Associate : la certification utile sur l’infrastructure as code.' },
    ],
  },
  {
    id: 'outils',
    icone: '🛠️',
    titre: 'Outils du quotidien',
    liens: [
      { texte: 'k9s : interface terminal, indispensable.' },
      { texte: 'kubectx et kubens : changer de cluster et de namespace.' },
      { texte: 'stern : suivre les journaux de plusieurs Pods.' },
      { texte: 'helm : empaqueter et installer.' },
      { texte: 'terraform : plan/apply pour l’infrastructure.' },
      { texte: 'ansible : playbooks, inventories et roles.' },
    ],
  },
  {
    id: 'ecosysteme',
    icone: '🌐',
    titre: 'Ecosysteme',
    liens: [
      { texte: 'CNCF Landscape : la carte complete', url: 'https://landscape.cncf.io/' },
      { texte: 'Artifact Hub : charts Helm et operateurs', url: 'https://artifacthub.io/' },
    ],
  },
  {
    id: 'francais',
    icone: '🇫🇷',
    titre: 'En francais',
    liens: [
      { texte: 'Meetups Kubernetes Paris, Lyon, Nantes, Toulouse.' },
      { texte: 'KCD France : la conference communautaire annuelle.' },
      { texte: 'Le canal #france du Slack Kubernetes.' },
    ],
  },
]
