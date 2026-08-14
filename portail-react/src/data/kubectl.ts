import type { OngletCommandes } from '../types/content.ts'

export const ONGLETS_KUBECTL: readonly OngletCommandes[] = [
  {
    id: 'observer',
    libelle: 'Observer',
    commandes: [
      { commande: 'kubectl get pods -A', effet: 'Liste tous les Pods de tous les namespaces' },
      { commande: 'kubectl get all -n prod', effet: "Vue d'ensemble des ressources d'un namespace" },
      { commande: 'kubectl get pods -o wide', effet: "Ajoute l'IP et le nœud d'exécution de chaque Pod" },
      { commande: 'kubectl get pods -w', effet: "Suit les changements d'état en direct" },
      { commande: 'kubectl describe pod NOM', effet: "Détail complet et événements : la première commande d'un diagnostic" },
      { commande: 'kubectl get events --sort-by=.lastTimestamp', effet: 'Ce qui vient de se passer dans le cluster, par ordre chronologique' },
      { commande: 'kubectl top pods', effet: 'Consommation CPU et mémoire réelle (nécessite metrics-server)' },
      { commande: 'kubectl config get-contexts', effet: 'Vérifier sur quel cluster vous êtes, avant toute action' },
    ],
    note: {
      ton: 'attention',
      texte: 'Le réflexe qui évite les accidents : vérifiez toujours votre contexte avant une commande destructrice. kubectl config current-context affiche le cluster ciblé.',
    },
  },
  {
    id: 'deployer',
    libelle: 'Déployer',
    commandes: [
      { commande: 'kubectl apply -f fichier.yaml', effet: "Applique l'état décrit, la commande déclarative de référence" },
      { commande: 'kubectl apply -f manifests/', effet: 'Applique tout un dossier de manifests' },
      { commande: 'kubectl diff -f fichier.yaml', effet: "Prévisualise l'effet avant d'appliquer" },
      { commande: 'kubectl create deploy web --image=nginx', effet: 'Crée rapidement un Deployment (utile en test)' },
      { commande: 'kubectl expose deploy web --port=80', effet: 'Crée le Service correspondant' },
      { commande: 'kubectl set image deploy/web web=nginx:1.27', effet: 'Déclenche une mise à jour progressive' },
      { commande: 'kubectl rollout status deploy/web', effet: "Suit l'avancement du déploiement" },
      { commande: 'kubectl rollout undo deploy/web', effet: 'Retour arrière immédiat vers la version précédente' },
      { commande: 'kubectl delete -f fichier.yaml', effet: 'Supprime les objets décrits par ce fichier' },
    ],
  },
  {
    id: 'diagnostiquer',
    libelle: 'Diagnostiquer',
    commandes: [
      { commande: 'kubectl logs NOM', effet: 'Affiche les journaux du conteneur' },
      { commande: 'kubectl logs NOM -f --tail=100', effet: 'Suivi en direct des 100 dernières lignes' },
      { commande: 'kubectl logs NOM --previous', effet: "Journaux de l'instance précédente, indispensable après un crash" },
      { commande: 'kubectl exec -it NOM -- sh', effet: 'Ouvre un shell dans le conteneur' },
      { commande: 'kubectl port-forward svc/api 8080:80', effet: "Accède au service depuis votre machine, sans l'exposer" },
      { commande: 'kubectl debug NOM -it --image=busybox', effet: "Attache un conteneur d'outils à un Pod sans outils" },
      { commande: 'kubectl get pod NOM -o yaml', effet: 'La définition complète, telle que stockée dans etcd' },
      { commande: 'kubectl explain deployment.spec.strategy', effet: "La documentation de l'API, hors ligne, dans le terminal" },
    ],
    note: {
      ton: 'info',
      texte: "Diagnostic type d'un Pod en échec : describe pour lire les événements (image introuvable ? mémoire insuffisante ?), puis logs --previous pour voir pourquoi le processus est mort, puis exec si le conteneur tourne encore.",
    },
  },
  {
    id: 'echelle',
    libelle: "Mettre à l'échelle",
    commandes: [
      { commande: 'kubectl scale deploy/web --replicas=5', effet: 'Fixe manuellement le nombre de répliques' },
      { commande: 'kubectl autoscale deploy/web --min=2 --max=10 --cpu-percent=70', effet: 'Crée un HPA en une ligne' },
      { commande: 'kubectl get hpa -w', effet: "Observe les décisions de l'autoscaler en direct" },
      { commande: 'kubectl cordon node-1', effet: 'Empêche toute nouvelle planification sur ce nœud' },
      { commande: 'kubectl drain node-1 --ignore-daemonsets', effet: 'Vide un nœud proprement avant maintenance' },
      { commande: 'kubectl uncordon node-1', effet: 'Remet le nœud en service' },
      { commande: 'kubectl rollout restart deploy/web', effet: 'Recrée tous les Pods progressivement (recharger une config)' },
    ],
  },
]

export const DEMARRAGE_LOCAL = `# Docker est déjà installé sur cette machine, il suffit d'ajouter kind
brew install kind

# Cluster de 3 nœuds prêt en 60 secondes environ
kind create cluster --name lab --config cluster/kind.yaml

# Déployer les exemples de ce portail
kubectl apply -f manifests/01-namespace.yaml
kubectl apply -f manifests/`
