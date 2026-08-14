import type { Avantage } from '../types/content.ts'

export const AVANTAGES: readonly Avantage[] = [
  {
    id: 'auto-reparation',
    icone: '🩹',
    titre: 'Auto-réparation',
    paragraphes: [
      "Le principe est clair dans Kubernetes : un conteneur planté, un nœud suspect ou un Pod hors cible déclenche une correction automatique. Terraform et Ansible n'ont pas cette boucle sur les applications, mais ils appliquent leur propre ordre de correction sur l'infrastructure et la configuration.",
    ],
    gain: "Moins d'astreintes de nuit",
  },
  {
    id: 'mise-a-echelle',
    icone: '📈',
    titre: "Mise à l'échelle automatique",
    paragraphes: [
      "Le HPA ajuste le nombre de répliques selon le CPU, la mémoire ou une métrique métier ; le Cluster Autoscaler ajoute ou retire des nœuds pour suivre la charge. C'est la couche applicative du système, tandis que Terraform et Ansible travaillent encore en amont ou en aval sur l'infrastructure et la config.",
      'Vous dimensionnez pour la moyenne, plus pour le pic annuel.',
    ],
    gain: 'Absorbe les pics sans surprovisionner',
  },
  {
    id: 'deploiements',
    icone: '🚀',
    titre: 'Déploiements sans interruption',
    paragraphes: [
      "La mise à jour progressive remplace les Pods par petits lots, en attendant que chaque nouveau soit prêt avant de retirer l'ancien. Si ça se passe mal, kubectl rollout undo revient à la version précédente en quelques secondes.",
    ],
    gain: 'Déployer en journée devient normal',
  },
  {
    id: 'declaratif',
    icone: '📝',
    titre: 'Modèle déclaratif et GitOps',
    paragraphes: [
      'Terraform décrit l\'état souhaité de l\'infrastructure, Ansible exécute des tâches idempotentes, et Kubernetes maintient les workloads applicatifs. Le point important est le même : la déclaration remplace la manipulation ad hoc et le code devient une source de vérité.',
    ],
    gain: 'Infrastructure reproductible et auditée',
  },
  {
    id: 'portabilite',
    icone: '🌍',
    titre: 'Portabilité, zéro verrouillage',
    paragraphes: [
      "Les modules Terraform et les playbooks Ansible travaillent avec des providers et des modules qui cachent les détails d'un cloud. Kubernetes fait le même travail sur le plan applicatif : la même charge peut tourner sur un petit cluster local ou sur une plateforme managée.",
    ],
    gain: 'Pouvoir de négociation avec le cloud',
  },
  {
    id: 'decouverte',
    icone: '🔗',
    titre: 'Découverte de services intégrée',
    paragraphes: [
      "Chaque Service reçoit un nom DNS stable et répartit automatiquement la charge sur ses Pods. Plus d'IP en dur, plus de fichier de configuration à régénérer quand une instance bouge.",
    ],
    gain: 'Fin du câblage manuel entre services',
  },
  {
    id: 'couts',
    icone: '💰',
    titre: 'Optimisation des coûts',
    paragraphes: [
      "Le scheduler tasse les charges sur le moins de machines possible (bin packing) en respectant les requests de chacune. Ajoutez les nœuds spot, la mise à l'échelle automatique et les quotas par équipe : la facture suit l'usage réel.",
    ],
    gain: "Taux d'utilisation des serveurs bien plus élevé",
  },
  {
    id: 'config',
    icone: '🔐',
    titre: 'Configuration et secrets découplés',
    paragraphes: [
      "ConfigMaps et Secrets sortent les paramètres et mots de passe de l'image. Ansible pousse les fichiers et variables dans les bons hôtes ; Terraform gère les composants qu'on provisionne. L'idée est la même : séparer les connaissances d'exécution de la forme de l'application.",
    ],
    gain: 'Une image, tous les environnements',
  },
  {
    id: 'stockage',
    icone: '💾',
    titre: 'Stockage orchestré',
    paragraphes: [
      "Via l'interface CSI, une application réclame 20 Gio en SSD et Kubernetes provisionne le disque cloud, l'attache au bon nœud et le rattache automatiquement si le Pod est déplacé.",
    ],
    gain: 'Les bases de données aussi peuvent tourner dessus',
  },
  {
    id: 'securite',
    icone: '🛡️',
    titre: 'Sécurité et cloisonnement',
    paragraphes: [
      "RBAC pour les droits, Namespaces et ResourceQuotas pour l'isolation, NetworkPolicies pour segmenter le réseau, Pod Security Standards pour interdire les conteneurs privilégiés, ServiceAccounts pour l'identité applicative.",
    ],
    gain: 'Le moindre privilège, appliqué par la plateforme',
  },
  {
    id: 'extensibilite',
    icone: '🧩',
    titre: 'Extensibilité et écosystème',
    paragraphes: [
      "Les CRD permettent d'ajouter vos propres types d'objets, et les opérateurs d'automatiser des savoir-faire complexes. Autour : Helm, Prometheus, Istio, cert-manager, Argo, et des centaines de projets qui parlent tous la même API.",
    ],
    gain: 'Vous étendez la plateforme, vous ne la contournez pas',
  },
  {
    id: 'observabilite',
    icone: '🔭',
    titre: 'Observabilité standardisée',
    paragraphes: [
      "Événements, états des Pods, métriques de ressources et journaux suivent un modèle uniforme. Un seul outillage (Prometheus, Grafana, Loki, OpenTelemetry) couvre toutes vos applications, quel que soit leur langage.",
    ],
    gain: 'Un tableau de bord pour tout le parc',
  },
]

/**
 * Pourquoi utiliser Terraform et Ansible en propre, au-dela des comparaisons
 * deja glissees dans les 12 avantages ci-dessus. Bloc distinct : ne pas
 * fusionner dans AVANTAGES, dont le decompte de 12 est repris dans le titre
 * de la section.
 */
export const POURQUOI_AUTRES_OUTILS: readonly Avantage[] = [
  {
    id: 'pourquoi-terraform',
    icone: '🏗️',
    titre: 'Pourquoi Terraform',
    paragraphes: [
      "Sans lui, l'infrastructure se construit a coups de clics dans une console, ou de scripts qui ne savent pas ce qu'ils ont deja cree. Terraform decrit l'etat cible dans du code versionne, calcule le graphe de dependances entre les ressources, puis compare cet etat a un fichier state avant de modifier quoi que ce soit.",
      "Le meme jeu de fichiers, avec des variables differentes, reproduit un environnement a l'identique. Le diff d'un plan se relit et se revoit avant d'etre applique, comme n'importe quelle autre revue de code.",
    ],
    gain: "L'infrastructure devient un historique Git, pas un souvenir",
  },
  {
    id: 'pourquoi-ansible',
    icone: '🧰',
    titre: 'Pourquoi Ansible',
    paragraphes: [
      "Configurer une machine a la main ne survit pas a la deuxieme machine : les scripts maison divergent, personne ne sait plus ce qui a ete applique ou. Ansible decrit la configuration cible dans un playbook YAML, et chaque module verifie l'etat reel avant d'agir, sans rien modifier si c'est deja conforme.",
      "Aucun agent a installer sur la cible : une simple connexion SSH suffit. Le meme playbook configure une machine ou cent, dans le meme ordre, avec le meme resultat.",
    ],
    gain: "Configurer cent machines comme une seule, de facon rejouable",
  },
]
