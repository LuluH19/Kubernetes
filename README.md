# ☸️ Portail Kubernetes

Un portail d'apprentissage en français : comprendre **ce que Kubernetes apporte**
et **tout ce qu'on peut en faire**, puis le pratiquer sur un vrai cluster local.

```
ouvrir index.html dans un navigateur
```

Page statique, aucune dépendance, aucun serveur, fonctionne hors ligne.

---

## Contenu du portail

| Section | Ce qu'on y trouve |
|---|---|
| **01 · Le problème résolu** | Avant / après, et le principe de la boucle de réconciliation |
| **02 · Les 12 avantages** | Chaque avantage avec son mécanisme et son bénéfice concret |
| **03 · Architecture** | Plan de contrôle, nœuds, et le trajet complet d'un `kubectl apply` |
| **04 · Catalogue d'objets** | 31 objets, filtrables par catégorie et cherchables |
| **05 · Ce qu'on peut faire** | 10 usages réels : microservices, batch, données, ML, edge, GitOps… |
| **06 · Commandes kubectl** | Aide-mémoire en 4 onglets : observer, déployer, diagnostiquer, mettre à l'échelle |
| **07 · Manifests commentés** | Les 6 manifests clés, expliqués ligne à ligne |
| **08 · Feuille de route** | 12 étapes de zéro à autonome, progression sauvegardée |
| **09 · Quiz** | 10 questions avec explication de chaque réponse |
| **10 · Limites & pièges** | Ce que Kubernetes ne fait pas, et quand il n'est pas justifié |
| **11 · Ressources** | Documentation, pratique gratuite, certifications, outils |

---

## Structure du dossier

```
.
├── index.html                     le portail, build autonome (genere, ne pas editer a la main)
├── portail-react/                 code source du portail (React + Vite + TypeScript)
├── cluster/
│   └── kind.yaml                  cluster local à 3 nœuds (pour kind, pas kubectl)
├── manifests/                     exemples Kubernetes applicables sur un vrai cluster
│   ├── 01-namespace.yaml          Namespace + ResourceQuota + LimitRange
│   ├── 02-config.yaml             ConfigMap + Secret
│   ├── 03-deployment.yaml         Deployment complet : sondes, ressources, sécurité
│   ├── 04-service-ingress.yaml    Service ClusterIP + Ingress
│   ├── 05-autoscaling.yaml        HorizontalPodAutoscaler + PodDisruptionBudget
│   ├── 06-statefulset.yaml        Service headless + StatefulSet + volumes
│   ├── 07-jobs.yaml               Job + CronJob
│   └── 08-securite.yaml           ServiceAccount + RBAC + NetworkPolicies
├── terraform/
│   └── main.tf                    exemple applicable (provider local, aucun compte cloud requis)
├── ansible/
│   ├── playbook.yml                exemple applicable (cible localhost, aucune machine distante requise)
│   ├── inventory.ini
│   └── templates/message.txt.j2
└── ide/                            poste de travail local : VS Code dans le navigateur
    ├── Dockerfile                  code-server + kubectl + terraform + ansible
    ├── docker-compose.yml
    ├── demarrer.sh
    └── arreter.sh
```

Le contenu (texte, catalogue, quiz...) se modifie dans `portail-react/src/`, jamais
dans `index.html` a la racine. Pour reconstruire ce fichier apres une modification :

```bash
cd portail-react
npm run verify        # typecheck + build + verification file://
cp dist/index.html ../index.html
```

Tous les manifests sont abondamment commentés : ils sont faits pour être **lus**
autant qu'appliqués.

---

## Mettre les mains dedans

`kubectl` et `docker` sont déjà installés sur cette machine. Il ne manque que
`kind`, qui fait tourner un cluster Kubernetes dans des conteneurs Docker.

### 1. Créer le cluster

```bash
brew install kind
kind create cluster --name lab --config cluster/kind.yaml

kubectl get nodes          # 3 nœuds : 1 control-plane, 2 workers
```

### 2. Déployer les exemples

```bash
kubectl apply -f manifests/01-namespace.yaml   # le namespace d'abord
kubectl apply -f manifests/                    # puis tout le reste

kubectl get all -n atelier
```

> Le namespace doit exister avant les objets qui vivent dedans. En pratique on
> laisse Kustomize ou Argo CD gérer cet ordre ; ici, deux commandes suffisent.

### 3. Voir l'application

```bash
kubectl port-forward -n atelier svc/web 8080:80
# puis ouvrir http://localhost:8080
```

### 4. Provoquer une panne

C'est l'exercice le plus parlant du parcours :

```bash
kubectl get pods -n atelier -w        # dans un premier terminal

# dans un second : on supprime UN seul Pod à la main
POD=$(kubectl get pod -n atelier -l app=web -o name | head -1)
kubectl delete -n atelier "$POD"
```

Le premier terminal montre le Pod disparaître et un remplaçant naître
immédiatement. Personne n'a rien demandé : le ReplicaSet a simplement constaté
un écart avec l'état désiré et l'a corrigé.

### 5. Mettre à jour, puis revenir en arrière

```bash
kubectl set image -n atelier deploy/web web=nginxinc/nginx-unprivileged:1.26-alpine
kubectl rollout status -n atelier deploy/web
kubectl rollout undo   -n atelier deploy/web
```

### 6. Nettoyer

```bash
kubectl delete ns atelier     # tout l'atelier d'un coup
kind delete cluster --name lab
```

---

## Poste de travail local : VS Code dans le navigateur

Pour pratiquer `kubectl`, `terraform` et `ansible` sans rien installer sur la
machine hôte : un conteneur [code-server](https://github.com/coder/code-server)
(VS Code servi dans le navigateur), avec les trois outils déjà installés, placé
sur le même réseau Docker que le cluster kind. `kubectl` y fonctionne sans
configuration à ajouter.

```bash
./ide/demarrer.sh
# Crée le cluster kind si besoin, construit l'image, démarre le conteneur.
# Ouvrir http://localhost:8080 avec le mot de passe affiché.

./ide/arreter.sh
# Arrête le conteneur. Le cluster kind et le mot de passe restent en place.
```

Le dépôt entier est monté dans le conteneur : les dossiers `terraform/` et
`ansible/` contiennent chacun un exemple réellement applicable, sans compte
cloud ni machine distante à préparer.

```bash
# Dans le terminal intégré de VS Code, une fois le poste de travail ouvert :
cd terraform && terraform init && terraform apply
cd ansible && ansible-playbook playbook.yml    # rejouable : la 2e execution ne change rien
```

Prérequis : Docker Desktop lancé. Le service n'écoute que sur `127.0.0.1`,
donc pas joignable depuis le réseau local. Le mot de passe est généré au
premier lancement et conservé d'un redémarrage à l'autre.

---

## Ce qui demande une brique en plus

Certains exemples ont besoin d'un composant que kind n'installe pas par défaut.
C'est volontaire : ces dépendances font partie de ce qu'il faut comprendre.

| Manifest | Prérequis | Sans lui |
|---|---|---|
| `04` · Ingress | un contrôleur Ingress | l'objet existe mais ne route rien |
| `05` · HPA | `metrics-server` | le HPA reste bloqué sur `<unknown>` |
| `08` · NetworkPolicy | un CNI qui les applique (Calico, Cilium) | **créées mais ignorées** par le CNI de kind |

```bash
# Contrôleur Ingress pour kind
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/main/deploy/static/provider/kind/deploy.yaml

# metrics-server (ajouter --kubelet-insecure-tls sur kind)
kubectl apply -f https://github.com/kubernetes-sigs/metrics-server/releases/latest/download/components.yaml
```

⚠️ Le troisième cas mérite l'attention : sur kind, les NetworkPolicies sont
acceptées par l'API mais **aucun composant ne les applique**. Le `deny-all` de
`08-securite.yaml` ne bloquera donc rien. C'est un piège classique : on croit
son cluster segmenté alors qu'il ne l'est pas.

---

## Ce que le portail ne prétend pas être

Ce n'est pas une référence exhaustive : la documentation officielle joue déjà ce
rôle et le fait mieux. C'est un **chemin d'entrée** : comprendre pourquoi
Kubernetes existe, ce qu'il change au quotidien, et par où commencer sans se
noyer. La section « Limites & pièges » du portail est là pour la même raison :
Kubernetes n'est pas toujours le bon outil, et c'est utile de savoir quand.

Pour aller plus loin : [kubernetes.io/fr/docs](https://kubernetes.io/fr/docs/home/)
· [Killercoda](https://killercoda.com/) · [CNCF Landscape](https://landscape.cncf.io/)
