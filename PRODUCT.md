# Portail React — Kubernetes, Terraform et Ansible

## Objectif

Créer un portail d’apprentissage francophone en une seule page pour comprendre et pratiquer :

* Kubernetes : orchestration et gestion des conteneurs ;
* Terraform : infrastructure as code ;
* Ansible : automatisation et configuration des machines.

Le portail doit expliquer pourquoi utiliser chaque outil, ce qu’il change concrètement et comment ils peuvent fonctionner ensemble.

Principe pédagogique :

**Comprendre → observer → pratiquer**

## Projet unique

`portail-react/` est l’unique projet à utiliser.

Toutes les modifications doivent être faites uniquement dans :

```text
portail-react/
```

Il ne faut pas créer ou maintenir une autre version du portail.

Les anciennes arborescences ou anciennes interfaces ne doivent pas être utilisées comme projet parallèle.

## Utilisateur

Le portail s’adresse principalement à un développeur francophone qui apprend seul.

Le contenu doit être accessible :

* à un débutant ;
* à quelqu’un qui souhaite approfondir ;
* jusqu’à un niveau permettant de préparer la CKA pour Kubernetes.

Le portail est utilisé pendant les sessions de travail, avec le portail à côté du terminal et des environnements de pratique.

## Principe pédagogique

Le portail ne doit pas être une copie de la documentation officielle.

Pour chaque technologie :

**Problème → solution → mécanisme → exemple → pratique**

Chaque notion importante doit expliquer ce qui se passe réellement, et pas seulement présenter du vocabulaire.

## Kubernetes

Le portail doit notamment expliquer :

* pourquoi Kubernetes existe ;
* son architecture ;
* ses objets principaux ;
* les contrôleurs et la réconciliation ;
* `kubectl` ;
* les manifests ;
* les usages ;
* les limites de Kubernetes ;
* la pratique sur un cluster local.

Le dépôt contient un environnement kind à 3 nœuds et des manifests d’exemple.

Les fonctionnalités nécessitant des composants supplémentaires doivent être clairement signalées.

## Terraform

Le portail doit expliquer notamment :

* pourquoi utiliser Terraform ;
* l’Infrastructure as Code ;
* les providers ;
* les ressources ;
* les variables ;
* les outputs ;
* le state ;
* `plan` / `apply` ;
* la gestion des changements ;
* les cas d’utilisation ;
* les limites.

L’objectif est de comprendre ce que Terraform automatise et comment il gère l’état de l’infrastructure.

## Ansible

Le portail doit expliquer notamment :

* pourquoi utiliser Ansible ;
* l’automatisation de configuration ;
* les inventaires ;
* les playbooks ;
* les tâches ;
* les modules ;
* les variables ;
* l’idempotence ;
* les rôles ;
* les cas d’utilisation ;
* les limites.

L’objectif est de comprendre comment Ansible configure et automatise des machines.

## Comprendre les différences

Le portail doit clairement montrer que Kubernetes, Terraform et Ansible ne font pas la même chose :

* Terraform → créer et gérer l’infrastructure ;
* Ansible → configurer et automatiser les machines ;
* Kubernetes → orchestrer et maintenir les applications conteneurisées.

Il doit également expliquer comment ces outils peuvent être utilisés ensemble.

## Contraintes techniques

Le projet utilise uniquement :

* React 19 ;
* TypeScript strict ;
* Vite ;
* le CSS à tokens existant.

Pas de :

* Next.js ;
* Tailwind ;
* bibliothèque de composants ;
* CSS-in-JS ;
* serveur ;
* routage ;
* dépendance externe à l’exécution.

## Fonctionnement hors ligne

Le portail doit pouvoir être ouvert directement avec :

```text
file://
```

Aucun serveur ou service externe ne doit être nécessaire pour consulter le portail.

Le build doit produire un `dist/index.html` autonome avec les ressources nécessaires intégrées.

Il ne doit y avoir :

* aucun CDN ;
* aucune police distante ;
* aucune image distante ;
* aucune dépendance Internet au runtime.

## Organisation des données

Les contenus doivent rester dans les modules de données typés de :

```text
portail-react/src/data/
```

Le rendu ne doit pas contenir directement les données pédagogiques.

Ajouter une notion, une question de quiz ou une étape de parcours doit pouvoir se faire en ajoutant une donnée, sans modifier toute l’interface.

## Structure du portail

Le portail reste organisé en 12 sections numérotées.

Les identifiants suivants ne doivent pas changer :

```text
#accueil
#probleme
#avantages
#architecture
#objets
#usages
#kubectl
#manifests
#parcours
#quiz
#limites
#ressources
```

La structure doit conserver cet ordre.

## Règles de contenu

Ne jamais inventer :

* des sorties de commandes ;
* des chiffres ;
* des comportements techniques ;
* des benchmarks ;
* des témoignages ;
* des métriques.

Une information présentée comme observable doit avoir été vérifiée.

Également :

* jamais `:latest` dans les images ;
* jamais de vrais secrets ;
* jamais de commande destructive sans garde-fou.

## Accessibilité

Le portail doit respecter :

* contraste texte minimum : 4.5:1 ;
* contraste des composants : 3:1 ;
* focus visible ;
* noms accessibles pour les contrôles ;
* respect de `prefers-reduced-motion` ;
* respect de `prefers-color-scheme` ;
* thème appliqué avant le premier rendu ;
* aucun élément invisible mais focusable ;
* aucun faux élément interactif ;
* retour clair pour les états normaux, vides et erreurs.

## Persistance

Les clés `localStorage` existantes doivent rester inchangées :

```text
k8s-progress
k8s-theme
```

## Vérification

La commande :

```bash
npm run verify
```

reste la vérification principale.

Elle doit notamment vérifier :

* le build ;
* le fonctionnement depuis `file://` ;
* le rendu réel ;
* le contenu attendu du portail.

## Principe général

Le portail doit permettre de comprendre simplement :

> Terraform crée et gère l’infrastructure.
> Ansible configure et automatise les machines.
> Kubernetes déploie et maintient les applications conteneurisées.

Mais le but n’est pas seulement de retenir cette phrase.

Le but est de comprendre pourquoi ces outils existent, comment ils fonctionnent, quand les utiliser, comment ils se complètent et comment vérifier leur fonctionnement par la pratique.

**`portail-react/` est l’unique projet et l’unique implémentation du portail.**
