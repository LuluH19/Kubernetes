import { useCallback, useState } from 'react'

/**
 * Etat persiste, lu une seule fois a l'initialisation (initialiseur paresseux).
 * Jamais de useEffect pour lire au montage : cela afficherait la mauvaise
 * valeur au premier rendu, puis la corrigerait dans un second, ce qui se voit.
 */
export function useLocalStorage<T>(
  cle: string,
  valeurParDefaut: T,
  estValide: (brut: unknown) => brut is T,
): [T, (valeur: T) => void] {
  const [valeur, setValeur] = useState<T>(() => {
    try {
      const brut = localStorage.getItem(cle)
      if (brut === null) return valeurParDefaut
      const analyse: unknown = JSON.parse(brut)
      return estValide(analyse) ? analyse : valeurParDefaut
    } catch {
      return valeurParDefaut
    }
  })

  const enregistrer = useCallback(
    (suivante: T) => {
      setValeur(suivante)
      try {
        localStorage.setItem(cle, JSON.stringify(suivante))
      } catch {
        // Stockage indisponible : l'etat reste valable pour la session.
      }
    },
    [cle],
  )

  return [valeur, enregistrer]
}
