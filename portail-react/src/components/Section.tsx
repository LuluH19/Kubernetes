import type { ReactNode } from 'react'

interface SectionProps {
  readonly id: string
  readonly surtitre: string
  readonly titre: string
  readonly chapeau?: ReactNode
  readonly children: ReactNode
}

export function Section({ id, surtitre, titre, chapeau, children }: SectionProps) {
  return (
    <section id={id} className="block" aria-labelledby={`${id}-titre`}>
      <span className="eyebrow">{surtitre}</span>
      <h2 id={`${id}-titre`}>{titre}</h2>
      {chapeau ? <p className="lead">{chapeau}</p> : null}
      {children}
    </section>
  )
}

interface NoteProps {
  readonly ton?: 'info' | 'attention'
  readonly children: ReactNode
}

export function Note({ ton = 'info', children }: NoteProps) {
  return <div className={ton === 'attention' ? 'note attention' : 'note'}>{children}</div>
}
