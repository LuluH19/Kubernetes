import type { GroupeNav } from '../types/content.ts'

export const GROUPES_NAV: readonly GroupeNav[] = [
  {
    titre: 'Comprendre',
    entrees: [
      { id: 'accueil', numero: '00', libelle: 'Accueil' },
      { id: 'probleme', numero: '01', libelle: 'Le problème résolu' },
      { id: 'avantages', numero: '02', libelle: 'Les 12 avantages' },
      { id: 'architecture', numero: '03', libelle: 'Architecture' },
    ],
  },
  {
    titre: 'Maîtriser',
    entrees: [
      { id: 'objets', numero: '04', libelle: "Catalogue d'objets" },
      { id: 'usages', numero: '05', libelle: "Ce qu'on peut faire" },
      { id: 'kubectl', numero: '06', libelle: 'Commandes kubectl' },
      { id: 'manifests', numero: '07', libelle: 'Exemples commentés' },
    ],
  },
  {
    titre: 'Pratiquer',
    entrees: [
      { id: 'parcours', numero: '08', libelle: 'Feuille de route' },
      { id: 'quiz', numero: '09', libelle: 'Quiz' },
      { id: 'limites', numero: '10', libelle: 'Limites et pièges' },
      { id: 'ressources', numero: '11', libelle: 'Ressources' },
    ],
  },
]

export const IDS_SECTIONS: readonly string[] = GROUPES_NAV.flatMap((g) =>
  g.entrees.map((e) => e.id),
)
