import { useCallback, useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const CLE = 'k8s-theme'

/**
 * Le theme initial n'est PAS recalcule ici : il a deja ete pose sur <html> par
 * le script inline de index.html, avant la premiere peinture. On le relit, ce
 * qui garantit que React et le DOM sont d'accord des le premier rendu.
 *
 * C'est la difference avec l'ancien portail, qui lisait localStorage apres le
 * rendu et provoquait un flash.
 */
function themeInitial(): Theme {
  const pose = document.documentElement.getAttribute('data-theme')
  return pose === 'light' ? 'light' : 'dark'
}

export function useTheme(): { theme: Theme; basculer: () => void } {
  const [theme, setTheme] = useState<Theme>(themeInitial)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(CLE, theme)
    } catch {
      // Navigation privee ou stockage plein : le theme reste valable pour la session.
    }
  }, [theme])

  const basculer = useCallback(() => {
    setTheme((actuel) => (actuel === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, basculer }
}
