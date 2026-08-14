import type { Composant, Noeud } from '../types/content.ts'

export const PLAN_CONTROLE: readonly Composant[] = [
  { nom: 'kube-apiserver', role: "La porte d'entree unique. Tout passe par lui : kubectl, les controleurs, les kubelets. Il authentifie, valide et enregistre." },
  { nom: 'etcd', role: "La base cle-valeur qui garde l'etat du cluster. Le seul composant reellement a sauvegarder." },
  { nom: 'kube-scheduler', role: 'Decide sur quel noeud placer chaque nouveau Pod, selon les ressources, les contraintes et les affinites.' },
  { nom: 'controller-manager', role: 'Fait tourner les boucles de reconciliation : Deployment, ReplicaSet, Job, noeuds, endpoints.' },
]

export const AGENTS_NOEUD: readonly Composant[] = [
  { nom: 'kubelet', role: "L'agent present sur chaque noeud : demarre les conteneurs demandes, execute les sondes, remonte l'etat." },
  { nom: 'kube-proxy et CNI', role: 'Programme les regles reseau pour que les Services et les Pods soient joignables partout dans le cluster.' },
  { nom: 'container runtime', role: 'containerd ou CRI-O : telecharge les images et lance reellement les conteneurs.' },
]

export const NOEUDS: readonly Noeud[] = [
  { nom: 'node-1', capacite: '8 vCPU, 32 Gio', pods: ['api-7f9c', 'api-2b1d', 'worker-9a'] },
  { nom: 'node-2', capacite: '8 vCPU, 32 Gio', pods: ['api-4e0f', 'front-c3', 'redis-0'] },
  { nom: 'node-3', capacite: '8 vCPU, 32 Gio', pods: ['front-8d', 'postgres-0'] },
]

export const TRAJET_APPLY = `# 1. kubectl envoie le YAML au kube-apiserver (authentification, validation, admission)
# 2. l'objet Deployment est ecrit dans etcd, rien ne tourne encore
# 3. le controleur Deployment voit le nouvel objet et cree un ReplicaSet
# 4. le controleur ReplicaSet cree 3 Pods en attente, sans noeud assigne
# 5. le scheduler choisit un noeud pour chaque Pod et l'inscrit dans etcd
# 6. le kubelet du noeud concerne voit un Pod pour moi et le demarre
# 7. le runtime telecharge l'image et lance le conteneur
# 8. la sonde readiness passe au vert, le Pod entre dans les endpoints du Service
# 9. le trafic commence a arriver, et la boucle de surveillance ne s'arrete jamais`

export const MECANISME_TERRAFORM: readonly Composant[] = [
  { nom: 'Fichiers .tf', role: "Decrivent l'etat souhaite de l'infrastructure : ressources, variables, sorties. Le texte est la source de verite." },
  { nom: 'Provider', role: "Le plugin qui traduit chaque ressource HCL en appels a l'API d'un fournisseur (cloud, SaaS, ou meme un simple fichier local)." },
  { nom: 'Graphe de dependances', role: 'Terraform relie les ressources entre elles pour savoir dans quel ordre creer, modifier ou detruire.' },
  { nom: 'State', role: "Le fichier qui memorise ce que Terraform pense avoir cree. C'est la reference comparee a chaque plan." },
]

export const TRAJET_TERRAFORM = `# 1. terraform init telecharge les providers declares dans les fichiers .tf
# 2. terraform plan lit le state actuel et le compare a l'etat ecrit dans le code
# 3. Terraform construit un graphe de dependances entre les ressources
# 4. le plan liste precisement ce qui sera cree, modifie ou detruit, sans rien changer
# 5. terraform apply execute ce plan, ressource par ressource, dans l'ordre du graphe
# 6. chaque ressource creee ou modifiee est enregistree dans le state
# 7. le state devient la nouvelle reference pour le prochain plan`

export const MECANISME_ANSIBLE: readonly Composant[] = [
  { nom: 'Inventaire', role: 'La liste des machines a configurer, groupees par role : web, base de donnees, equilibreur...' },
  { nom: 'Playbook', role: "Le fichier YAML qui decrit une liste ordonnee de taches a appliquer sur un groupe d'hotes." },
  { nom: 'Modules', role: "Les briques reutilisables (apt, copy, service, template...) que chaque tache invoque. Chacune sait verifier l'etat avant d'agir." },
  { nom: 'Connexion SSH', role: "Aucun agent a installer sur la machine cible : Ansible se connecte en SSH (ou WinRM) et execute les modules a distance." },
]

export const TRAJET_ANSIBLE = `# 1. ansible-playbook lit l'inventaire pour savoir quelles machines cibler
# 2. pour chaque hote du groupe, Ansible ouvre une connexion SSH
# 3. chaque tache du playbook invoque un module (apt, copy, service...)
# 4. le module verifie d'abord l'etat actuel de la machine
# 5. si l'etat correspond deja a ce qui est demande, la tache est ignoree : c'est l'idempotence
# 6. sinon, le module applique le changement puis rapporte "changed"
# 7. a la fin, Ansible affiche un recapitulatif ok / changed / failed, par hote`
