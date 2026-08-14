import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

/**
 * Contrainte structurante du projet : le portail doit rester ouvrable par
 * double-clic, sans serveur, depuis une URL file://.
 *
 * Un module ES externe (la sortie Vite par defaut) est bloque depuis file://
 * a cause de l'origine opaque : la page reste blanche, sans erreur visible.
 * Un module inline, lui, s'execute. viteSingleFile met donc tout le JS et le
 * CSS dans un index.html unique.
 *
 * Ne retirez pas viteSingleFile sans lancer `npm run verify:offline`.
 */
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  build: {
    outDir: 'dist',
    cssCodeSplit: false,
    assetsInlineLimit: 100_000_000,
  },
})
