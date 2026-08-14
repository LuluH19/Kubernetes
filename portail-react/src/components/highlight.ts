/**
 * Coloration syntaxique minimale, sous forme de jetons.
 *
 * L'ancien portail construisait le HTML colore par concatenation de chaines,
 * avec une fonction d'echappement maison. React rend cette approche inutile et
 * dangereuse : on produit des jetons, le rendu s'occupe de l'echappement.
 */

export type Classe = 'cm' | 'k' | 's' | 'n' | null

export interface Jeton {
  /** Identite stable, portee par la donnee et non par la position de rendu. */
  readonly cle: string
  readonly texte: string
  readonly classe: Classe
}

/** Jeton avant attribution de sa cle, usage interne au tokenizer. */
type JetonBrut = Omit<Jeton, 'cle'>

/** Position du '#' qui ouvre un commentaire, en ignorant ceux dans une chaine. */
function indexCommentaire(ligne: string): number {
  let guillemet: string | null = null
  for (let i = 0; i < ligne.length; i++) {
    const c = ligne[i]
    if (guillemet !== null) {
      if (c === guillemet) guillemet = null
      continue
    }
    if (c === '"' || c === "'") {
      guillemet = c
      continue
    }
    if (c === '#' && (i === 0 || ligne[i - 1] === ' ')) return i
  }
  return -1
}

/** Chaines entre guillemets et litteraux numeriques ou booleens. */
function jetonsValeur(fragment: string): JetonBrut[] {
  const jetons: JetonBrut[] = []
  const motif = /("[^"]*"|'[^']*')|\b(\d+(?:\.\d+)?|true|false|null)\b/g
  let dernier = 0
  let m: RegExpExecArray | null

  while ((m = motif.exec(fragment)) !== null) {
    if (m.index > dernier) {
      jetons.push({ texte: fragment.slice(dernier, m.index), classe: null })
    }
    jetons.push({ texte: m[0], classe: m[1] !== undefined ? 's' : 'n' })
    dernier = m.index + m[0].length
  }
  if (dernier < fragment.length) {
    jetons.push({ texte: fragment.slice(dernier), classe: null })
  }
  return jetons
}

function ligneYaml(ligne: string): JetonBrut[] {
  const jetons: JetonBrut[] = []

  const ic = indexCommentaire(ligne)
  const code = ic === -1 ? ligne : ligne.slice(0, ic)
  const commentaire = ic === -1 ? null : ligne.slice(ic)

  const cle = /^(\s*(?:-\s+)?)([A-Za-z0-9_.\-/]+)(:)/.exec(code)
  if (cle) {
    jetons.push({ texte: cle[1] ?? '', classe: null })
    jetons.push({ texte: cle[2] ?? '', classe: 'k' })
    jetons.push({ texte: ':', classe: null })
    jetons.push(...jetonsValeur(code.slice(cle[0].length)))
  } else {
    jetons.push(...jetonsValeur(code))
  }

  if (commentaire !== null) jetons.push({ texte: commentaire, classe: 'cm' })
  return jetons
}

function ligneShell(ligne: string): JetonBrut[] {
  const ic = indexCommentaire(ligne)
  if (ic === -1) return [{ texte: ligne, classe: null }]
  return [
    { texte: ligne.slice(0, ic), classe: null },
    { texte: ligne.slice(ic), classe: 'cm' },
  ]
}

/** Mots-cles de bloc HCL : type de bloc suivi d'une ou deux etiquettes entre guillemets. */
const MOT_CLE_BLOC_HCL = /^(resource|data|variable|output|provider|module|terraform|locals)$/

function ligneHcl(ligne: string): JetonBrut[] {
  const jetons: JetonBrut[] = []

  const ic = indexCommentaire(ligne)
  const code = ic === -1 ? ligne : ligne.slice(0, ic)
  const commentaire = ic === -1 ? null : ligne.slice(ic)

  const bloc = /^(\s*)([a-z_]+)\b/.exec(code)
  const cle = /^(\s*)([A-Za-z0-9_\-]+)(\s*=\s*)/.exec(code)

  if (bloc && MOT_CLE_BLOC_HCL.test(bloc[2] ?? '')) {
    jetons.push({ texte: bloc[1] ?? '', classe: null })
    jetons.push({ texte: bloc[2] ?? '', classe: 'k' })
    jetons.push(...jetonsValeur(code.slice(bloc[0].length)))
  } else if (cle) {
    jetons.push({ texte: cle[1] ?? '', classe: null })
    jetons.push({ texte: cle[2] ?? '', classe: 'k' })
    jetons.push({ texte: cle[3] ?? '', classe: null })
    jetons.push(...jetonsValeur(code.slice(cle[0].length)))
  } else {
    jetons.push(...jetonsValeur(code))
  }

  if (commentaire !== null) jetons.push({ texte: commentaire, classe: 'cm' })
  return jetons
}

export type Langage = 'yaml' | 'shell' | 'hcl'

/**
 * Flux plat de jetons, sauts de ligne compris. Le rendu n'a donc qu'une seule
 * liste a parcourir, et chaque jeton porte sa propre cle : le composant n'a
 * jamais besoin de l'index de tableau comme identite React.
 */
export function colorer(source: string, langage: Langage): Jeton[] {
  const traiter = langage === 'yaml' ? ligneYaml : langage === 'hcl' ? ligneHcl : ligneShell
  const lignes = source.split('\n')
  const flux: Jeton[] = []

  lignes.forEach((ligne, indexLigne) => {
    traiter(ligne).forEach((jeton, indexJeton) => {
      flux.push({ ...jeton, cle: `l${indexLigne}j${indexJeton}` })
    })
    if (indexLigne < lignes.length - 1) {
      flux.push({ cle: `l${indexLigne}saut`, texte: '\n', classe: null })
    }
  })

  return flux
}
