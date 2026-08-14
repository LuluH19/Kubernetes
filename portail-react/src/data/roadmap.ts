import type { EtapeParcours } from '../types/content.ts'

export const ETAPES: readonly EtapeParcours[] = [
  { id: '1', niveau: 'Découverte', titre: 'Monter un cluster local', texte: 'brew install kind puis kind create cluster --name lab. Vérifiez avec kubectl get nodes.' },
  { id: '2', niveau: 'Découverte', titre: 'Déployer une première application', texte: 'kubectl create deploy web --image=nginx, puis observez le Pod naître avec kubectl get pods -w.' },
  { id: '3', niveau: 'Découverte', titre: 'Y accéder', texte: 'Créez un Service avec kubectl expose, puis atteignez-le via kubectl port-forward. Vous venez de faire de la découverte de service.' },
  { id: '4', niveau: 'Fondations', titre: 'Passer au déclaratif', texte: 'Exportez votre Deployment en YAML, versionnez-le, supprimez tout, puis recréez avec kubectl apply -f. Le vrai mode de travail.' },
  { id: '5', niveau: 'Fondations', titre: 'Provoquer une panne', texte: "Supprimez un Pod à la main et regardez-le renaître. Puis cassez la sonde liveness et observez les redémarrages. L'auto-réparation devient tangible." },
  { id: '6', niveau: 'Fondations', titre: 'Mettre à jour et revenir en arrière', texte: 'kubectl set image pour changer de version, rollout status pour suivre, rollout undo pour annuler.' },
  { id: '7', niveau: 'Intermédiaire', titre: 'Externaliser la configuration', texte: 'Déplacez vos paramètres dans une ConfigMap et vos identifiants dans un Secret, puis injectez-les via envFrom.' },
  { id: '8', niveau: 'Intermédiaire', titre: 'Déclarer les ressources', texte: 'Ajoutez requests et limits, installez metrics-server, et lisez la consommation réelle avec kubectl top.' },
  { id: '9', niveau: 'Intermédiaire', titre: "Automatiser la mise à l'échelle", texte: 'Créez un HPA, générez de la charge, et regardez les répliques monter puis redescendre.' },
  { id: '10', niveau: 'Confirmé', titre: 'Persister des données', texte: 'Déployez PostgreSQL en StatefulSet avec un volumeClaimTemplate. Supprimez le Pod : les données survivent.' },
  { id: '11', niveau: 'Confirmé', titre: 'Sécuriser', texte: 'Créez un namespace dédié, un ServiceAccount, un Role limité, et une NetworkPolicy deny-all que vous ouvrez ensuite service par service.' },
  { id: '12', niveau: 'Confirmé', titre: 'Industrialiser', texte: 'Empaquetez avec Helm ou Kustomize, puis branchez Argo CD : le cluster se synchronise seul sur votre dépôt Git. Vous faites du GitOps.' },
]
