const STATS = [
  { valeur: '2014', libelle: 'Cree par Google, puis confie a la CNCF' },
  { valeur: '96 % environ', libelle: "des organisations l'utilisent ou l'evaluent (CNCF)" },
  { valeur: '200+', libelle: "types d'objets natifs et extensibles" },
  { valeur: '0 €', libelle: 'de licence, open source Apache 2.0' },
] as const

export function Hero() {
  return (
    <section id="accueil" className="hero" aria-labelledby="accueil-titre">
      <span className="eyebrow">☸️ Terraform · Ansible · Kubernetes</span>
      <h1 id="accueil-titre">
        Trois outils, trois missions differentes : <em>infra</em>, <em>config</em>{' '}
        et <em>applications</em>.
      </h1>
      <p className="lead">
        Terraform cree et gere l&apos;infrastructure. Ansible configure et automatise
        les machines. Kubernetes deploie et maintient les applications
        conteneurisées. Ce portail explique leur role reel, leurs mecanismes et la
        facon dont ils se completent sans se confondre.
      </p>

      <div className="hero-actions">
        <a className="btn btn-primary" href="#avantages">
          Decouvrir les avantages
        </a>
        <a className="btn btn-ghost" href="#parcours">
          Suivre le parcours
        </a>
        <a className="btn btn-ghost" href="#quiz">
          Tester mes connaissances
        </a>
      </div>

      <div className="stats">
        {STATS.map((stat) => (
          <div className="stat" key={stat.valeur}>
            <b>{stat.valeur}</b>
            <span>{stat.libelle}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
