import { useEffect, useState } from 'react'

/**
 * Renvoie l'identifiant de la section actuellement lue.
 * Le decalage compense la barre superieure collante (60px) plus une marge.
 */
export function useScrollSpy(identifiants: readonly string[], decalage = 120): string {
  const [actif, setActif] = useState<string>(identifiants[0] ?? '')

  useEffect(() => {
    function synchroniser(): void {
      const position = window.scrollY + decalage
      let courant = identifiants[0] ?? ''
      for (const id of identifiants) {
        const element = document.getElementById(id)
        if (element && element.offsetTop <= position) courant = id
      }
      setActif(courant)
    }

    synchroniser()
    window.addEventListener('scroll', synchroniser, { passive: true })
    window.addEventListener('resize', synchroniser)
    return () => {
      window.removeEventListener('scroll', synchroniser)
      window.removeEventListener('resize', synchroniser)
    }
  }, [identifiants, decalage])

  return actif
}
