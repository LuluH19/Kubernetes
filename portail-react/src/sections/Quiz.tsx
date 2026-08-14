import { useState } from 'react'
import { Section } from '../components/Section.tsx'
import { QUESTIONS } from '../data/quiz.ts'

type Reponses = Record<string, number>

export function Quiz() {
  const [reponses, setReponses] = useState<Reponses>({})

  const traitees = QUESTIONS.filter((q) => reponses[q.id] !== undefined)
  const justes = traitees.filter((q) => reponses[q.id] === q.bonneReponse).length
  const termine = traitees.length === QUESTIONS.length

  function repondre(idQuestion: string, choix: number): void {
    if (reponses[idQuestion] !== undefined) return
    setReponses({ ...reponses, [idQuestion]: choix })
  }

  return (
    <Section
      id="quiz"
      surtitre="09 · Verification"
      titre={`Quiz : ${QUESTIONS.length} questions`}
      chapeau="Chaque reponse est expliquee des que vous l'avez donnee."
    >
      <div className="quiz">
        {/* Le score reste visible pendant qu'on repond. Dans l'ancien portail
            il etait injecte apres la dixieme question, donc hors champ au
            moment ou il se mettait a jour. */}
        <div className="quiz-head">
          <span className="quiz-score" role="status" aria-live="polite">
            {traitees.length === 0 ? (
              'Repondez pour voir votre score.'
            ) : (
              <>
                <b>{justes}</b> bonne{justes > 1 ? 's' : ''} reponse
                {justes > 1 ? 's' : ''} sur {traitees.length} question
                {traitees.length > 1 ? 's' : ''} traitee{traitees.length > 1 ? 's' : ''}
                {termine ? '.' : ` (sur ${QUESTIONS.length}).`}
              </>
            )}
          </span>
          {traitees.length > 0 ? (
            <button type="button" className="btn-link" onClick={() => setReponses({})}>
              Recommencer
            </button>
          ) : null}
        </div>

        {termine ? (
          <p style={{ marginTop: 12 }}>
            {justes === QUESTIONS.length
              ? 'Sans faute, vous avez les bases solides.'
              : 'Relisez les sections correspondantes, puis relancez le quiz avec Recommencer.'}
          </p>
        ) : null}

        {QUESTIONS.map((question, index) => {
          const choisi = reponses[question.id]
          const repondu = choisi !== undefined

          return (
            <div className="q" key={question.id}>
              <p>
                <span className="qn">{String(index + 1).padStart(2, '0')}</span>
                {question.enonce}
              </p>
              <div className="opts">
                {question.options.map((option, i) => {
                  let etat: string | undefined
                  if (repondu) {
                    if (i === question.bonneReponse) etat = 'juste'
                    else if (i === choisi) etat = 'faux'
                  }
                  return (
                    <button
                      key={option}
                      type="button"
                      className="opt"
                      data-etat={etat}
                      disabled={repondu}
                      onClick={() => repondre(question.id, i)}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
              {repondu ? <p className="explain">{question.explication}</p> : null}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
