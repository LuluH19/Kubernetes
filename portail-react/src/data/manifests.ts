import type { ExempleManifest } from '../types/content.ts'

export const EXEMPLES: readonly ExempleManifest[] = [
  {
    id: 'deployment',
    libelle: 'Deployment',
    intro: "Le socle de toute application sans etat : repliques, sondes, ressources et strategie de mise a jour.",
    langage: 'yaml',
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3              # 3 copies reparties sur des noeuds differents
  strategy:
    type: RollingUpdate    # mise a jour progressive, sans coupure
    rollingUpdate:
      maxSurge: 1          # 1 Pod supplementaire pendant la bascule
      maxUnavailable: 0    # 0 Pod perdu : capacite toujours pleine
  selector:
    matchLabels: { app: api }
  template:
    metadata:
      labels: { app: api }
    spec:
      containers:
        - name: api
          image: "ghcr.io/exemple/api:1.4.2"   # jamais latest en prod
          ports: [{ containerPort: 8080 }]

          # Ressources : requests = reservation, limits = plafond
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits:   { cpu: "500m", memory: "512Mi" }

          # Pret a recevoir du trafic ?
          readinessProbe:
            httpGet: { path: /ready, port: 8080 }
            periodSeconds: 5

          # Encore vivant ? Sinon, on redemarre.
          livenessProbe:
            httpGet: { path: /healthz, port: 8080 }
            initialDelaySeconds: 15

          securityContext:
            runAsNonRoot: true
            allowPrivilegeEscalation: false`,
  },
  {
    id: 'service-ingress',
    libelle: 'Service et Ingress',
    intro: "Le Service donne une adresse stable, l'Ingress ouvre la porte vers l'exterieur avec TLS automatique.",
    langage: 'yaml',
    code: `apiVersion: v1
kind: Service
metadata:
  name: api
spec:
  type: ClusterIP        # joignable via le DNS interne : api.default.svc
  selector: { app: api }  # c'est l'etiquette qui fait le lien
  ports:
    - port: 80           # port du Service
      targetPort: 8080   # port du conteneur
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: api
  annotations:
    # cert-manager obtient et renouvelle le certificat tout seul
    cert-manager.io/cluster-issuer: letsencrypt-prod
spec:
  ingressClassName: nginx
  tls:
    - hosts: [api.exemple.fr]
      secretName: api-tls
  rules:
    - host: api.exemple.fr
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service: { name: api, port: { number: 80 } }`,
  },
  {
    id: 'config-secret',
    libelle: 'Config et Secret',
    intro: "La configuration sort de l'image. Une seule image traverse tous les environnements.",
    langage: 'yaml',
    code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: api-config
data:
  LOG_LEVEL: "info"
  FEATURE_NEW_CART: "true"
---
apiVersion: v1
kind: Secret
metadata:
  name: api-secret
type: Opaque
stringData:                # evite d'encoder soi-meme en base64
  DATABASE_URL: "postgres://api:motdepasse@postgres:5432/prod"
---
# Injection dans le conteneur (extrait du Deployment)
envFrom:
  - configMapRef: { name: api-config }
  - secretRef:    { name: api-secret }`,
    note: {
      ton: 'attention',
      texte: "A savoir : un Secret n'est encode qu'en base64, pas chiffre. Activez le chiffrement au repos dans etcd, limitez les acces par RBAC, et pour la production preferez un gestionnaire externe (Vault, External Secrets Operator, Secrets Store CSI).",
    },
  },
  {
    id: 'autoscaling',
    libelle: 'Autoscaling',
    intro: 'Le nombre de repliques suit la charge, et un budget de disruption protege la disponibilite.',
    langage: 'yaml',
    code: `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2          # jamais moins de 2 : pas de point unique de panne
  maxReplicas: 20
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300   # on descend doucement, pas de yo-yo
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: api
spec:
  minAvailable: 1          # au moins 1 Pod debout pendant la maintenance
  selector:
    matchLabels: { app: api }`,
  },
  {
    id: 'statefulset',
    libelle: 'StatefulSet',
    intro: 'Pour les applications avec etat : identite stable, volume dedie, demarrage ordonne.',
    langage: 'yaml',
    code: `apiVersion: apps/v1
kind: StatefulSet
metadata:
  name: postgres
spec:
  serviceName: postgres   # Service headless, DNS postgres-0.postgres
  replicas: 3
  selector:
    matchLabels: { app: postgres }
  template:
    metadata:
      labels: { app: postgres }
    spec:
      containers:
        - name: postgres
          image: "postgres:16"
          volumeMounts:
            - name: data
              mountPath: /var/lib/postgresql/data

  # Un volume distinct est cree automatiquement pour CHAQUE replique
  # et lui reste attache, meme apres un redemarrage ou un deplacement.
  volumeClaimTemplates:
    - metadata: { name: data }
      spec:
        accessModes: [ReadWriteOnce]
        storageClassName: fast-ssd
        resources:
          requests: { storage: "20Gi" }`,
  },
  {
    id: 'cronjob',
    libelle: 'CronJob',
    intro: 'Le remplacement moderne du crontab, avec tentatives automatiques et historique.',
    langage: 'yaml',
    code: `apiVersion: batch/v1
kind: CronJob
metadata:
  name: sauvegarde-nuit
spec:
  schedule: "0 3 * * *"        # tous les jours a 3 h du matin
  timeZone: "Europe/Paris"
  concurrencyPolicy: Forbid    # pas deux sauvegardes en meme temps
  successfulJobsHistoryLimit: 3
  failedJobsHistoryLimit: 3
  jobTemplate:
    spec:
      backoffLimit: 2            # 2 nouvelles tentatives en cas d'echec
      template:
        spec:
          restartPolicy: OnFailure
          containers:
            - name: dump
              image: "postgres:16"
              command: ["sh", "-c", "pg_dump $DATABASE_URL | gzip > /sauvegardes/dump.sql.gz"]
              envFrom:
                - secretRef: { name: api-secret }`,
  },
  {
    id: 'terraform',
    libelle: 'Terraform',
    intro: "Un fichier .tf declare une variable, un provider, une ressource et une sortie. Terraform construit un graphe entre ces blocs, compare le resultat au state, puis cree ou modifie uniquement ce qui a change.",
    langage: 'hcl',
    code: `# Variable : parametre le module sans toucher au code
variable "nom_bucket" {
  type        = string
  description = "Nom du bucket de stockage a creer"
}

# Provider : le plugin qui sait parler a l'API du fournisseur cible
provider "aws" {
  region = "eu-west-3"
}

# Ressource : un objet reel que Terraform va creer, suivre et pouvoir detruire
resource "aws_s3_bucket" "donnees" {
  bucket = var.nom_bucket        # reference a la variable declaree plus haut

  tags = {
    environnement = "production"
    gere_par      = "terraform"  # rappel : ne jamais modifier cette ressource a la main
  }
}

# Sortie : une valeur calculee, reutilisable par un autre module ou affichee
output "arn_bucket" {
  value = aws_s3_bucket.donnees.arn
}`,
    note: {
      ton: 'info',
      texte: "Exemple illustratif : ce fichier cible un fournisseur cloud, pas execute ici. Un exemple reellement applicable (provider local, sans compte cloud) se trouve dans terraform/ a la racine du depot, et se lance depuis le poste de travail local decrit en section Ressources.",
    },
  },
  {
    id: 'ansible',
    libelle: 'Ansible',
    intro: "Un playbook cible un groupe de l'inventaire et enchaine des taches. Chaque tache appelle un module, qui verifie d'abord l'etat de la machine avant d'agir : c'est ce qui rend le playbook idempotent, rejouable sans risque.",
    langage: 'yaml',
    code: `---
- name: Configurer les serveurs web        # le play : qui est cible, et comment
  hosts: web                               # groupe defini dans l'inventaire
  become: true                             # execute les taches en sudo

  vars:
    paquet_web: nginx

  tasks:
    - name: Installer le paquet web
      ansible.builtin.apt:                 # module : verifie l'etat avant d'agir
        name: "{{ paquet_web }}"
        state: present                     # idempotent : rien ne se passe si deja installe
        update_cache: true

    - name: Deposer la configuration
      ansible.builtin.template:
        src: nginx.conf.j2
        dest: /etc/nginx/nginx.conf
      notify: Redemarrer nginx             # handler declenche seulement si le fichier change

  handlers:
    - name: Redemarrer nginx
      ansible.builtin.service:
        name: nginx
        state: restarted`,
    note: {
      ton: 'info',
      texte: "Exemple illustratif : ce fichier cible de vrais serveurs distants, pas execute ici. Un exemple reellement applicable (cible localhost, sans machine distante) se trouve dans ansible/ a la racine du depot, et se lance depuis le poste de travail local decrit en section Ressources.",
    },
  },
]
