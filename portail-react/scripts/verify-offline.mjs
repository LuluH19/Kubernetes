/**
 * Garde-fou de non-regression : le portail construit doit s'executer depuis
 * une URL file://, sans serveur.
 *
 * Pourquoi ce script existe : un `vite build` standard emet un module ES
 * externe, bloque depuis file:// (origine opaque). La page reste blanche,
 * sans erreur visible, et le defaut est INVISIBLE en developpement puisque le
 * serveur Vite sert en http://. Seul ce controle l'attrape.
 *
 * Usage : npm run verify:offline   (apres npm run build)
 */
import { existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const racine = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const artefact = resolve(racine, 'dist/index.html')

const CHROME =
  process.env.CHROME_BIN ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

/* Ce que React doit avoir rendu. Ces nombres sont le contenu reel du portail :
   si l'un tombe a zero, c'est que le script ne s'est pas execute. */
const ATTENDU = [
  { libelle: 'Cartes du catalogue', motif: /class="obj"/g, nombre: 31 },
  { libelle: 'Questions du quiz', motif: /class="q"/g, nombre: 15 },
  { libelle: 'Etapes du parcours', motif: /class="step"/g, nombre: 12 },
  { libelle: 'Cartes (avantages, usages, limites, ressources)', motif: /class="card"/g, nombre: 50 },
]

function echec(message) {
  console.error(`\n  ECHEC : ${message}\n`)
  process.exit(1)
}

if (!existsSync(artefact)) {
  echec(`${artefact} est absent. Lancez d'abord : npm run build`)
}

if (!existsSync(CHROME)) {
  echec(
    `Chrome introuvable a ${CHROME}.\n` +
      `  Definissez CHROME_BIN pour pointer vers votre navigateur.`,
  )
}

let dom = ''
try {
  dom = execFileSync(
    CHROME,
    [
      '--headless',
      '--disable-gpu',
      '--dump-dom',
      '--virtual-time-budget=5000',
      `file://${artefact}`,
    ],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 },
  )
} catch (erreur) {
  echec(`Chrome n'a pas pu rendre la page : ${erreur.message}`)
}

const scriptsExternes = (dom.match(/<script[^>]+type="module"[^>]+src=/g) ?? []).length

console.log('\n  Verification hors ligne (file://)')

let manquant = false
for (const attendu of ATTENDU) {
  const trouve = (dom.match(attendu.motif) ?? []).length
  const ok = trouve === attendu.nombre
  if (!ok) manquant = true
  console.log(
    `  ${attendu.libelle.padEnd(24)} ${String(trouve).padStart(3)} / ${attendu.nombre}  ${ok ? 'ok' : 'ECHEC'}`,
  )
}
console.log(`  ${'Modules ES externes'.padEnd(24)} ${String(scriptsExternes).padStart(3)}       ${scriptsExternes === 0 ? 'ok' : 'ECHEC'}`)

if (manquant) {
  echec(
    'Le contenu attendu n’a pas ete rendu depuis file://.\n' +
      "  Si tous les compteurs sont a zero : vite-plugin-singlefile a ete retire\n" +
      '  de vite.config.ts, donc la sortie contient un module ES externe.\n' +
      "  Si un seul compteur a bouge : le contenu a change, ajustez ATTENDU.",
  )
}

if (scriptsExternes > 0) {
  echec(
    'La sortie contient encore un module ES externe.\n' +
      '  Il sera bloque depuis file:// meme si ce rendu a fonctionne.',
  )
}

console.log('\n  OK : le portail construit s’ouvre sans serveur.\n')
