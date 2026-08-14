/** Types partages du contenu. Aucun composant ne redeclare ces formes. */
import type { Langage } from '../components/highlight.ts'

export type Categorie =
  | 'workload'
  | 'reseau'
  | 'config'
  | 'stockage'
  | 'securite'
  | 'scaling'

/** Exhaustif : ajouter une categorie sans son libelle casse la compilation. */
export const LIBELLE_CATEGORIE: Record<Categorie, string> = {
  workload: 'Charges',
  reseau: 'Reseau',
  config: 'Config',
  stockage: 'Stockage',
  securite: 'Securite',
  scaling: 'Echelle',
}

export interface ObjetK8s {
  readonly id: string
  readonly nom: string
  readonly categorie: Categorie
  readonly description: string
  readonly commande: string
}

export interface Avantage {
  readonly id: string
  readonly icone: string
  readonly titre: string
  readonly paragraphes: readonly string[]
  readonly gain: string
}

export interface Usage {
  readonly id: string
  readonly icone: string
  readonly titre: string
  readonly texte: string
}

export interface Limite {
  readonly id: string
  readonly icone: string
  readonly titre: string
  readonly texte: string
}

export interface Commande {
  readonly commande: string
  readonly effet: string
}

export interface OngletCommandes {
  readonly id: string
  readonly libelle: string
  readonly commandes: readonly Commande[]
  readonly note?: { readonly ton: 'info' | 'attention'; readonly texte: string }
}

export interface ExempleManifest {
  readonly id: string
  readonly libelle: string
  readonly intro: string
  readonly code: string
  readonly langage: Langage
  readonly note?: { readonly ton: 'info' | 'attention'; readonly texte: string }
}

export interface EtapeParcours {
  readonly id: string
  readonly niveau: string
  readonly titre: string
  readonly texte: string
}

export interface Question {
  readonly id: string
  readonly enonce: string
  readonly options: readonly string[]
  readonly bonneReponse: number
  readonly explication: string
}

export interface LienRessource {
  readonly texte: string
  readonly url?: string
}

export interface GroupeRessources {
  readonly id: string
  readonly icone: string
  readonly titre: string
  readonly liens: readonly LienRessource[]
}

export interface EntreeNav {
  readonly id: string
  readonly numero: string
  readonly libelle: string
}

export interface GroupeNav {
  readonly titre: string
  readonly entrees: readonly EntreeNav[]
}

export interface Composant {
  readonly nom: string
  readonly role: string
}

export interface Noeud {
  readonly nom: string
  readonly capacite: string
  readonly pods: readonly string[]
}
