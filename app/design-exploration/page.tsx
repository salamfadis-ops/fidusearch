import type { Metadata } from "next";

import styles from "./design-exploration.module.css";

export const metadata: Metadata = {
  title: "Exploration visuelle — Landing Fidusearch",
  description: "Comparaison privée de trois directions artistiques pour Fidusearch.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const promise = {
  title: "Créez votre entreprise en Suisse avec les bons experts.",
  description:
    "Obtenez gratuitement votre feuille de route personnalisée, estimez votre budget de création et trouvez la fiduciaire adaptée à votre projet.",
  primaryAction: "Commencer mon diagnostic gratuit",
  secondaryAction: "Voir un exemple",
} as const;

const trustItems = [
  "Gratuit",
  "Sans engagement",
  "Données confidentielles",
  "Fiduciaires sélectionnées",
] as const;

const benefits = [
  {
    index: "01",
    title: "Forme juridique adaptée",
    description:
      "Comparez les structures selon votre projet, votre équipe et vos ambitions.",
  },
  {
    index: "02",
    title: "Estimation des coûts",
    description:
      "Visualisez les frais de création et le budget d’accompagnement indicatif.",
  },
  {
    index: "03",
    title: "Feuille de route",
    description:
      "Avancez avec des étapes ordonnées, des documents et des priorités claires.",
  },
  {
    index: "04",
    title: "Fiduciaire recommandée",
    description: "Identifiez les expertises les plus cohérentes avec votre situation.",
  },
] as const;

const processSteps = [
  "Répondez à quelques questions",
  "Recevez votre diagnostic",
  "Consultez votre plan d’action",
  "Échangez avec un expert",
] as const;

const kitItems = [
  "Checklist de création",
  "Calendrier indicatif",
  "Estimation des coûts",
  "Documents à réunir",
  "Erreurs fréquentes à éviter",
] as const;

const faqItems = [
  "Le diagnostic est-il vraiment gratuit ?",
  "Combien de temps faut-il pour obtenir mon résultat ?",
  "Les estimations sont-elles garanties ?",
  "Comment les fiduciaires sont-elles sélectionnées ?",
] as const;

type Direction = {
  id: "a" | "b" | "c";
  label: string;
  name: string;
  position: string;
  rationale: string;
  advantages: readonly string[];
  limits: readonly string[];
};

const directions: readonly Direction[] = [
  {
    id: "a",
    label: "Concept A",
    name: "Confiance suisse premium",
    position: "Précis · crédible · rassurant",
    rationale:
      "Une composition éditoriale très maîtrisée qui rend la recommandation tangible dès le premier écran et installe immédiatement un climat de sérieux.",
    advantages: [
      "Crédibilité immédiate pour une décision financière",
      "Lecture familière pour un public suisse large",
      "Très bon équilibre entre conseil et produit",
    ],
    limits: [
      "Expression plus conventionnelle",
      "Différenciation technologique moins spectaculaire",
    ],
  },
  {
    id: "b",
    label: "Concept B",
    name: "SaaS moderne et dynamique",
    position: "Rapide · digital · orienté résultats",
    rationale:
      "Le diagnostic devient le héros : graphiques, progression et modules flottants donnent la sensation d’un produit logiciel déjà mature.",
    advantages: [
      "Forte différenciation face aux fiduciaires classiques",
      "Valeur du produit comprise très rapidement",
      "Univers attractif pour les fondateurs tech",
    ],
    limits: [
      "Le sombre peut sembler moins accessible",
      "Risque de surpromesse technologique si le service reste humain",
    ],
  },
  {
    id: "c",
    label: "Concept C",
    name: "Humain, accessible et entrepreneurial",
    position: "Humain · pédagogique · chaleureux",
    rationale:
      "Une narration douce transforme les démarches administratives en parcours guidé, avec davantage d’espace, de respiration et de proximité.",
    advantages: [
      "Réduit fortement l’anxiété liée à la création",
      "Très lisible pour un public non expert",
      "Voix de marque mémorable et accessible",
    ],
    limits: [
      "Perception moins institutionnelle",
      "Peut sous-signaler la profondeur financière du service",
    ],
  },
] as const;

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={styles.brand} data-inverse={inverse || undefined}>
      <span className={styles.brandMark}>F</span>
      <span>Fidusearch</span>
    </span>
  );
}

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

function DirectionHeader({ direction }: { direction: Direction }) {
  return (
    <header className={styles.directionHeader}>
      <div>
        <p className={styles.directionLabel}>{direction.label}</p>
        <h2>{direction.name}</h2>
        <p className={styles.directionPosition}>{direction.position}</p>
      </div>
      <p className={styles.directionRationale}>{direction.rationale}</p>
      <div className={styles.directionNotes}>
        <div>
          <p className={styles.noteLabel}>Avantages</p>
          <ul>
            {direction.advantages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className={styles.noteLabel}>Points de vigilance</p>
          <ul>
            {direction.limits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}

function MockBrowser({
  concept,
  children,
}: {
  concept: "a" | "b" | "c";
  children: React.ReactNode;
}) {
  return (
    <div className={styles.browserShell}>
      <div className={styles.browserBar}>
        <span className={styles.browserDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.browserAddress}>fidusearch.ch</span>
        <span className={styles.browserViewport}>1440 × auto</span>
      </div>
      <div
        className={`${styles.desktopCanvas} ${styles[`canvas${concept.toUpperCase()}`]}`}
      >
        {children}
      </div>
    </div>
  );
}

function MobileShell({
  concept,
  children,
}: {
  concept: "a" | "b" | "c";
  children: React.ReactNode;
}) {
  return (
    <aside
      className={styles.mobileColumn}
      aria-label={`Aperçu mobile du concept ${concept}`}
    >
      <p className={styles.previewLabel}>Aperçu mobile · 390 px</p>
      <div className={styles.phoneShell}>
        <div className={styles.phoneTop} aria-hidden="true">
          <span>9:41</span>
          <i />
          <span>100%</span>
        </div>
        <div
          className={`${styles.phoneCanvas} ${styles[`canvas${concept.toUpperCase()}`]}`}
        >
          {children}
        </div>
      </div>
    </aside>
  );
}

function TrustRow({ className = "" }: { className?: string }) {
  return (
    <div className={`${styles.trustRow} ${className}`}>
      {trustItems.map((item) => (
        <span key={item}>
          <i aria-hidden="true">✓</i>
          {item}
        </span>
      ))}
    </div>
  );
}

function Disclaimer() {
  return <span className={styles.disclaimer}>Exemple indicatif · sans garantie</span>;
}

function ResultMetrics({ compact = false }: { compact?: boolean }) {
  const metrics = [
    ["Forme recommandée", "Sàrl"],
    ["Budget estimé", "3 850 CHF"],
    ["Délai indicatif", "10 à 15 jours"],
    ["Étapes restantes", "4"],
  ] as const;

  return (
    <div className={compact ? styles.metricsCompact : styles.metricsGrid}>
      {metrics.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}

function ConceptA() {
  const direction = directions[0];

  return (
    <section id="concept-a" className={styles.directionSection} data-tone="a">
      <DirectionHeader direction={direction} />
      <div className={styles.showcaseGrid}>
        <MockBrowser concept="a">
          <header className={styles.aHeader}>
            <Brand />
            <nav aria-label="Navigation de la maquette A">
              <span>Créer son entreprise</span>
              <span>Trouver une fiduciaire</span>
              <span>Ressources</span>
            </nav>
            <button type="button">Diagnostic gratuit</button>
          </header>

          <section className={styles.aHero}>
            <div className={styles.aHeroCopy}>
              <p className={styles.aEyebrow}>Votre projet · notre précision</p>
              <h3>{promise.title}</h3>
              <p>{promise.description}</p>
              <div className={styles.aActions}>
                <button type="button">
                  {promise.primaryAction} <Arrow />
                </button>
                <button type="button">{promise.secondaryAction}</button>
              </div>
              <p className={styles.aMicrocopy}>
                3 minutes · Résultat immédiat · Sans engagement
              </p>
            </div>
            <div className={styles.aResultCard}>
              <div className={styles.aResultTop}>
                <div>
                  <span>Votre diagnostic</span>
                  <strong>Projet prêt à structurer</strong>
                </div>
                <div className={styles.aScore}>
                  <strong>82</strong>
                  <span>/100</span>
                </div>
              </div>
              <div className={styles.aScoreLine}>
                <i />
              </div>
              <ResultMetrics />
              <div className={styles.aNextStep}>
                <span>Prochaine priorité</span>
                <strong>Valider la forme juridique</strong>
                <Arrow />
              </div>
              <Disclaimer />
            </div>
          </section>

          <TrustRow className={styles.aTrust} />

          <section className={styles.aSection}>
            <div className={styles.aSectionLead}>
              <p>Une décision mieux préparée</p>
              <h4>Tout ce qu’il faut clarifier, réuni au même endroit.</h4>
            </div>
            <div className={styles.aBenefitGrid}>
              {benefits.map((benefit) => (
                <article key={benefit.index}>
                  <span>{benefit.index}</span>
                  <h5>{benefit.title}</h5>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.aProcess}>
            <div>
              <p>Un parcours lisible</p>
              <h4>De votre première question au bon expert.</h4>
            </div>
            <ol>
              {processSteps.map((step, index) => (
                <li key={step}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.aDiagnostic}>
            <div className={styles.aDiagnosticCopy}>
              <p>Business Start 360</p>
              <h4>Un diagnostic qui s’adapte à votre situation.</h4>
              <ul>
                <li>8 questions simples</li>
                <li>Une recommandation expliquée</li>
                <li>Des estimations clairement signalées</li>
              </ul>
            </div>
            <div className={styles.aQuestionCard}>
              <div className={styles.aQuestionProgress}>
                <span>Étape 3 sur 8</span>
                <strong>38%</strong>
              </div>
              <div className={styles.aProgressTrack}>
                <i />
              </div>
              <p>STRUCTURE</p>
              <h5>Quelle forme juridique envisagez-vous ?</h5>
              {["Sàrl", "SA", "Raison individuelle", "Je ne sais pas encore"].map(
                (answer, index) => (
                  <div key={answer} data-selected={index === 3 || undefined}>
                    <span>{answer}</span>
                    <i>{index === 3 ? "✓" : ""}</i>
                  </div>
                ),
              )}
            </div>
          </section>

          <section className={styles.aExample}>
            <div className={styles.aExampleHeader}>
              <div>
                <p>Exemple de résultat</p>
                <h4>Votre feuille de route, prête à être utilisée.</h4>
              </div>
              <div className={styles.aScoreLarge}>
                <strong>82%</strong>
                <span>Score de préparation</span>
              </div>
            </div>
            <div className={styles.aResultLayout}>
              <ResultMetrics />
              <div className={styles.aPriorities}>
                <span>Actions prioritaires</span>
                <ol>
                  <li>Confirmer la Sàrl avec un expert</li>
                  <li>Valider le nom et le siège</li>
                  <li>Préparer les justificatifs</li>
                </ol>
              </div>
              <div className={styles.aDocuments}>
                <span>Documents à préparer</span>
                <p>Pièce d’identité</p>
                <p>Adresse du siège</p>
                <p>Répartition du capital</p>
              </div>
            </div>
            <Disclaimer />
          </section>

          <section className={styles.aKit}>
            <div>
              <p>Kit Créateur</p>
              <h4>Gardez le cap après votre diagnostic.</h4>
              <p>
                Un dossier pratique pour organiser votre lancement sans multiplier les
                sources.
              </p>
              <button type="button">
                Découvrir le Kit <Arrow />
              </button>
            </div>
            <ul>
              {kitItems.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {item}
                  <i>✓</i>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.aProof}>
            <p>EXEMPLE DE MAQUETTE · TÉMOIGNAGE FICTIF</p>
            <blockquote>
              “J’ai enfin compris les décisions à prendre avant de contacter une
              fiduciaire.”
            </blockquote>
            <span>Camille, projet de conseil · contenu illustratif</span>
          </section>

          <section className={styles.aFaq}>
            <div>
              <p>Questions fréquentes</p>
              <h4>Des réponses claires avant de commencer.</h4>
            </div>
            <div>
              {faqItems.map((item) => (
                <p key={item}>
                  {item}
                  <span>+</span>
                </p>
              ))}
            </div>
          </section>

          <section className={styles.aFinalCta}>
            <div>
              <p>Votre prochaine décision commence ici.</p>
              <h4>Obtenez votre feuille de route personnalisée.</h4>
            </div>
            <button type="button">
              {promise.primaryAction} <Arrow />
            </button>
          </section>

          <footer className={styles.aFooter}>
            <Brand inverse />
            <span>Créer son entreprise</span>
            <span>Trouver une fiduciaire</span>
            <span>Ressources</span>
            <span>© Fidusearch · Suisse</span>
          </footer>
        </MockBrowser>

        <MobileShell concept="a">
          <div className={styles.mobileAHeader}>
            <Brand />
            <span>Menu</span>
          </div>
          <section className={styles.mobileAHero}>
            <p>DIAGNOSTIC GRATUIT · 3 MINUTES</p>
            <h3>{promise.title}</h3>
            <p>{promise.description}</p>
            <button type="button">
              Commencer gratuitement <Arrow />
            </button>
          </section>
          <div className={styles.mobileAResult}>
            <div>
              <span>Score de préparation</span>
              <strong>82%</strong>
            </div>
            <ResultMetrics compact />
            <Disclaimer />
          </div>
          <TrustRow />
          <section className={styles.mobileBenefits}>
            <p>CE QUE VOUS OBTENEZ</p>
            {benefits.slice(0, 3).map((item) => (
              <div key={item.index}>
                <span>{item.index}</span>
                <strong>{item.title}</strong>
              </div>
            ))}
          </section>
        </MobileShell>
      </div>
    </section>
  );
}

function ConceptB() {
  const direction = directions[1];

  return (
    <section id="concept-b" className={styles.directionSection} data-tone="b">
      <DirectionHeader direction={direction} />
      <div className={styles.showcaseGrid}>
        <MockBrowser concept="b">
          <header className={styles.bHeader}>
            <Brand inverse />
            <nav aria-label="Navigation de la maquette B">
              <span>Créer son entreprise</span>
              <span>Trouver une fiduciaire</span>
              <span>Ressources</span>
            </nav>
            <button type="button">
              Diagnostic gratuit <Arrow />
            </button>
          </header>

          <section className={styles.bHero}>
            <div className={styles.bGlow} aria-hidden="true" />
            <p className={styles.bPill}>
              <i /> Business Start 360 · Disponible
            </p>
            <h3>Transformez votre projet suisse en plan d’action.</h3>
            <p>{promise.description}</p>
            <div className={styles.bActions}>
              <button type="button">
                {promise.primaryAction} <Arrow />
              </button>
              <button type="button">{promise.secondaryAction}</button>
            </div>
            <div className={styles.bProductStage}>
              <div className={styles.bProductNav}>
                <span>FIDUSEARCH / DIAGNOSTIC</span>
                <span>Projet · Lausanne</span>
                <span className={styles.bLive}>● Analyse en direct</span>
              </div>
              <div className={styles.bDashboard}>
                <div className={styles.bMainPanel}>
                  <div className={styles.bScorePanel}>
                    <span>Score de préparation</span>
                    <strong>82</strong>
                    <i>/100</i>
                    <div>
                      <span />
                    </div>
                  </div>
                  <div className={styles.bRecommendation}>
                    <span>FORME RECOMMANDÉE</span>
                    <strong>Sàrl</strong>
                    <p>Équilibre entre protection, souplesse et ambitions du projet.</p>
                  </div>
                </div>
                <div className={styles.bModuleGrid}>
                  <div>
                    <span>Budget</span>
                    <strong>3 850 CHF</strong>
                    <i>estimation</i>
                  </div>
                  <div>
                    <span>Délai</span>
                    <strong>10–15 jours</strong>
                    <i>indicatif</i>
                  </div>
                  <div>
                    <span>Progression</span>
                    <strong>4 étapes</strong>
                    <i>restantes</i>
                  </div>
                  <div>
                    <span>Documents</span>
                    <strong>3 / 7</strong>
                    <i>préparés</i>
                  </div>
                </div>
              </div>
              <Disclaimer />
            </div>
          </section>

          <TrustRow className={styles.bTrust} />

          <section className={styles.bBenefits}>
            <div className={styles.bSectionHeading}>
              <p>{"// TOUT CE QU’IL VOUS FAUT"}</p>
              <h4>Moins d’incertitude. Plus de décisions utiles.</h4>
            </div>
            <div className={styles.bBento}>
              {benefits.map((item, index) => (
                <article
                  key={item.index}
                  data-wide={index === 0 || index === 3 || undefined}
                >
                  <span>{item.index}</span>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                  <div className={styles.bMiniViz} data-index={index}>
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.bProcess}>
            <div className={styles.bSectionHeading}>
              <p>{"// DU PROJET À L’EXPERT"}</p>
              <h4>Quatre étapes. Une trajectoire nette.</h4>
            </div>
            <ol>
              {processSteps.map((step, index) => (
                <li key={step}>
                  <span>0{index + 1}</span>
                  <div>
                    <i />
                    <strong>{step}</strong>
                    <small>{index < 3 ? "Étape suivante" : "Mise en relation"}</small>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.bDiagnostic}>
            <div className={styles.bDiagnosticTop}>
              <div>
                <p>BUSINESS START 360</p>
                <h4>Le bon contexte, capturé en huit questions.</h4>
              </div>
              <div className={styles.bProgressOrb}>
                <strong>38%</strong>
                <span>3 / 8</span>
              </div>
            </div>
            <div className={styles.bQuestionLayout}>
              <div className={styles.bQuestionRail}>
                {[
                  "Projet",
                  "Canton",
                  "Structure",
                  "Activité",
                  "Équipe",
                  "Besoins",
                  "Calendrier",
                  "Contact",
                ].map((item, index) => (
                  <span key={item} data-active={index === 2 || undefined}>
                    {index + 1}. {item}
                  </span>
                ))}
              </div>
              <div className={styles.bQuestionPanel}>
                <span>QUESTION ACTIVE · STRUCTURE</span>
                <h5>Quelle forme juridique envisagez-vous ?</h5>
                <div className={styles.bAnswerGrid}>
                  {["Sàrl", "SA", "Raison individuelle", "Guide-moi"].map(
                    (item, index) => (
                      <div key={item} data-active={index === 3 || undefined}>
                        <i>{index + 1}</i>
                        <strong>{item}</strong>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>

          <section className={styles.bResult}>
            <div className={styles.bResultLead}>
              <p>{"// EXEMPLE DE RÉSULTAT"}</p>
              <h4>Une synthèse exploitable, pas un score décoratif.</h4>
              <Disclaimer />
            </div>
            <div className={styles.bResultConsole}>
              <div className={styles.bConsoleTop}>
                <span>result.json</span>
                <span>Analyse complétée</span>
              </div>
              <div className={styles.bConsoleGrid}>
                <div className={styles.bConsoleScore}>
                  <strong>82%</strong>
                  <span>Prêt à avancer</span>
                </div>
                <ResultMetrics />
                <div className={styles.bConsoleList}>
                  <span>PRIORITÉS</span>
                  <p>01 · Valider la Sàrl</p>
                  <p>02 · Confirmer le siège</p>
                  <p>03 · Réunir 7 documents</p>
                </div>
                <div className={styles.bConsoleList}>
                  <span>DOCUMENTS</span>
                  <p>✓ Identité</p>
                  <p>○ Répartition du capital</p>
                  <p>○ Attestation de siège</p>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.bKit}>
            <div className={styles.bKitCard}>
              <span>KIT CRÉATEUR / 05 MODULES</span>
              <h4>Votre espace de lancement, déjà structuré.</h4>
              <button type="button">
                Explorer le Kit <Arrow />
              </button>
            </div>
            <div className={styles.bKitModules}>
              {kitItems.map((item, index) => (
                <div key={item}>
                  <span>0{index + 1}</span>
                  <strong>{item}</strong>
                  <i>↗</i>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.bProof}>
            <span>EXEMPLE DE MAQUETTE · TÉMOIGNAGE FICTIF</span>
            <blockquote>
              “Le résultat m’a permis de passer d’une liste de questions à trois décisions
              concrètes.”
            </blockquote>
            <p>Alex, projet logiciel · contenu illustratif</p>
          </section>

          <section className={styles.bFaq}>
            <div className={styles.bSectionHeading}>
              <p>{"// FAQ"}</p>
              <h4>Les réponses avant le prochain clic.</h4>
            </div>
            <div>
              {faqItems.map((item, index) => (
                <p key={item}>
                  <span>0{index + 1}</span>
                  {item}
                  <i>+</i>
                </p>
              ))}
            </div>
          </section>

          <section className={styles.bFinalCta}>
            <span>PRÊT À CADRER VOTRE PROJET ?</span>
            <h4>Votre feuille de route commence en 3 minutes.</h4>
            <button type="button">
              {promise.primaryAction} <Arrow />
            </button>
            <div className={styles.bFinalGlow} aria-hidden="true" />
          </section>

          <footer className={styles.bFooter}>
            <Brand inverse />
            <div>
              <span>Créer son entreprise</span>
              <span>Trouver une fiduciaire</span>
              <span>Ressources</span>
            </div>
            <p>© Fidusearch · Conçu en Suisse</p>
          </footer>
        </MockBrowser>

        <MobileShell concept="b">
          <div className={styles.mobileBHeader}>
            <Brand inverse />
            <span>••</span>
          </div>
          <section className={styles.mobileBHero}>
            <p>
              <i /> BUSINESS START 360
            </p>
            <h3>Transformez votre projet en plan d’action.</h3>
            <span>{promise.description}</span>
            <button type="button">
              Commencer gratuitement <Arrow />
            </button>
          </section>
          <div className={styles.mobileBDashboard}>
            <div className={styles.mobileBScore}>
              <span>Score</span>
              <strong>82</strong>
              <i>/100</i>
            </div>
            <div className={styles.mobileBForm}>
              <span>Forme recommandée</span>
              <strong>Sàrl</strong>
              <p>Confiance élevée</p>
            </div>
            <ResultMetrics compact />
            <Disclaimer />
          </div>
          <TrustRow />
          <section className={styles.mobileBenefits}>
            <p>{"// VOTRE DIAGNOSTIC"}</p>
            {benefits.slice(0, 3).map((item) => (
              <div key={item.index}>
                <span>{item.index}</span>
                <strong>{item.title}</strong>
              </div>
            ))}
          </section>
        </MobileShell>
      </div>
    </section>
  );
}

function ConceptC() {
  const direction = directions[2];
  const conceptCDescription =
    "Recevez gratuitement votre feuille de route personnalisée, votre estimation de budget et trouvez la fiduciaire adaptée à votre projet.";
  const conceptCBenefits = [
    {
      id: "structure",
      title: "Structure juridique adaptée",
      description: "Identifiez la forme la plus cohérente avec votre projet.",
    },
    {
      id: "budget",
      title: "Estimation du budget",
      description: "Anticipez les principaux coûts avant de vous engager.",
    },
    {
      id: "roadmap",
      title: "Feuille de route personnalisée",
      description: "Visualisez vos priorités dans le bon ordre.",
    },
    {
      id: "expert",
      title: "Fiduciaire recommandée",
      description: "Trouvez l’expertise adaptée aux besoins identifiés.",
    },
  ] as const;

  const priorities = [
    "Choisir la structure juridique",
    "Vérifier la TVA",
    "Préparer l’affiliation AVS",
    "Identifier les assurances nécessaires",
  ] as const;

  const diagnosticPreview = (mobile = false) => (
    <div className={styles.cDiagnosticPreview} data-mobile={mobile || undefined}>
      <div className={styles.cPreviewHeader}>
        <div>
          <span>Votre diagnostic</span>
          <strong>Votre projet est presque prêt.</strong>
        </div>
        <div className={styles.cScoreRing} aria-label="Score de préparation : 82 %">
          <strong>82</strong>
          <span>%</span>
        </div>
      </div>

      <div className={styles.cScoreProgress} aria-hidden="true">
        <i />
      </div>

      <div className={styles.cPreviewMetrics}>
        <div>
          <span>Forme recommandée</span>
          <strong>Sàrl</strong>
        </div>
        <div>
          <span>Budget estimé</span>
          <strong>3 850 CHF</strong>
        </div>
        <div>
          <span>Délai estimé</span>
          <strong>10 à 15 jours</strong>
        </div>
        <div>
          <span>Étapes restantes</span>
          <strong>4</strong>
        </div>
      </div>

      <div className={styles.cRoadmapIntro}>
        <i>F</i>
        <p>
          <strong>On avance ensemble.</strong>
          <span>Vos prochaines priorités</span>
        </p>
      </div>

      <ol className={styles.cPriorityList}>
        {priorities.slice(0, mobile ? 2 : priorities.length).map((item, index) => (
          <li key={item}>
            <i>{index + 1}</i>
            <span>{item}</span>
          </li>
        ))}
      </ol>

      <div className={styles.cPreviewFooter}>
        <button type="button">
          Voir ma feuille de route <Arrow />
        </button>
        <small>Exemple indicatif</small>
      </div>
    </div>
  );

  return (
    <section id="concept-c" className={styles.directionSection} data-tone="c">
      <DirectionHeader direction={direction} />
      <div className={styles.showcaseGrid}>
        <MockBrowser concept="c">
          <header className={styles.cHeader}>
            <Brand />
            <nav aria-label="Navigation de la maquette C">
              <span>Créer son entreprise</span>
              <span>Trouver une fiduciaire</span>
              <span>Comment ça marche</span>
              <span>FAQ</span>
            </nav>
            <button type="button">Diagnostic gratuit</button>
          </header>

          <section className={styles.cHero}>
            <div className={styles.cHeroCopy}>
              <p className={styles.cEyebrow}>Un projet à la fois</p>
              <h3>{promise.title}</h3>
              <p>{conceptCDescription}</p>
              <div className={styles.cActions}>
                <button type="button">
                  {promise.primaryAction} <Arrow />
                </button>
                <button type="button">Voir un exemple de résultat</button>
              </div>
              <div className={styles.cReassurance}>
                <span>✓ Environ 3 minutes</span>
                <span>✓ Sans engagement</span>
                <span>✓ Résultat immédiat</span>
              </div>
            </div>
            <div className={styles.cJourneyIllustration}>{diagnosticPreview()}</div>
          </section>

          <section className={styles.cProofLine}>
            <strong>
              Un diagnostic pour structurer votre projet avant de vous engager.
            </strong>
            <div>
              <span>Création d’entreprise</span>
              <i aria-hidden="true" />
              <span>Forme juridique</span>
              <i aria-hidden="true" />
              <span>Budget</span>
              <i aria-hidden="true" />
              <span>Délais</span>
              <i aria-hidden="true" />
              <span>Fiduciaire</span>
            </div>
          </section>

          <section className={styles.cBenefits}>
            <div className={styles.cSectionLead}>
              <p>Ce que vous recevez</p>
              <h4>Quatre réponses concrètes pour avancer.</h4>
            </div>
            <div className={styles.cBenefitCards}>
              {conceptCBenefits.map((item, index) => (
                <article key={item.id} data-color={index}>
                  <span
                    className={styles.cBenefitIcon}
                    data-icon={item.id}
                    aria-hidden="true"
                  >
                    <i />
                    <i />
                  </span>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.cProcess}>
            <div className={styles.cSectionLead}>
              <p>Comment ça fonctionne</p>
              <h4>Quatre petits pas pour y voir beaucoup plus clair.</h4>
            </div>
            <ol>
              {processSteps.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  <strong>{step}</strong>
                  <i aria-hidden="true">{index < 3 ? "↝" : "✓"}</i>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.cDiagnostic}>
            <div className={styles.cDiagnosticCopy}>
              <p>Business Start 360</p>
              <h4>Un diagnostic qui ressemble à une conversation.</h4>
              <p>
                Pas de jargon, pas de formulaire interminable. Chaque réponse sert à
                préparer la suivante.
              </p>
              <span>8 questions · environ 3 minutes</span>
            </div>
            <div className={styles.cConversation}>
              <div className={styles.cConversationTop}>
                <span>3 sur 8</span>
                <div>
                  <i />
                </div>
                <strong>38%</strong>
              </div>
              <p className={styles.cBotBubble}>
                Pour commencer, quelle forme juridique imaginez-vous ?
              </p>
              <div className={styles.cChoiceStack}>
                {[
                  "Une Sàrl",
                  "Une SA",
                  "Une raison individuelle",
                  "Je préfère être guidé",
                ].map((item, index) => (
                  <p key={item} data-selected={index === 3 || undefined}>
                    <i>{index === 3 ? "✓" : ""}</i>
                    {item}
                  </p>
                ))}
              </div>
              <p className={styles.cHelper}>
                Vous pourrez modifier cette réponse plus tard.
              </p>
            </div>
          </section>

          <section className={styles.cResult}>
            <div className={styles.cResultPaper}>
              <div className={styles.cPaperHeader}>
                <div>
                  <p>Votre diagnostic</p>
                  <h4>Vous êtes prêt à structurer votre projet.</h4>
                </div>
                <div>
                  <strong>82%</strong>
                  <span>Préparation</span>
                </div>
              </div>
              <ResultMetrics />
              <div className={styles.cPaperColumns}>
                <div>
                  <span>Vos trois priorités</span>
                  <p>1. Confirmer la Sàrl</p>
                  <p>2. Choisir le siège</p>
                  <p>3. Préparer le capital</p>
                </div>
                <div>
                  <span>Documents utiles</span>
                  <p>□ Identité</p>
                  <p>□ Preuve de siège</p>
                  <p>□ Répartition du capital</p>
                </div>
              </div>
              <Disclaimer />
            </div>
            <div className={styles.cResultSide}>
              <p>Un résultat qui vous aide à agir.</p>
              <h4>Comprenez le “pourquoi” avant le “comment”.</h4>
              <span>
                Les estimations restent indicatives et sont toujours présentées comme
                telles.
              </span>
            </div>
          </section>

          <section className={styles.cKit}>
            <div className={styles.cKitFolders}>
              {kitItems.map((item, index) => (
                <div key={item} data-index={index}>
                  <span>0{index + 1}</span>
                  <strong>{item}</strong>
                  <i>✓</i>
                </div>
              ))}
            </div>
            <div className={styles.cKitCopy}>
              <p>Kit Créateur</p>
              <h4>Votre compagnon de route, même après le diagnostic.</h4>
              <span>
                Checklist, calendrier, coûts et documents dans un seul dossier simple à
                consulter.
              </span>
              <button type="button">
                Découvrir le Kit <Arrow />
              </button>
            </div>
          </section>

          <section className={styles.cProof}>
            <div className={styles.cQuoteMark}>“</div>
            <div>
              <span>EXEMPLE DE MAQUETTE · TÉMOIGNAGE FICTIF</span>
              <blockquote>
                Je ne savais pas par où commencer. La feuille de route m’a montré la
                première décision, puis la suivante.
              </blockquote>
              <p>Nora, projet de studio créatif · contenu illustratif</p>
            </div>
          </section>

          <section className={styles.cFaq}>
            <div className={styles.cSectionLead}>
              <p>Questions fréquentes</p>
              <h4>Demandez-nous ce qui vous retient encore.</h4>
            </div>
            <div>
              {faqItems.map((item, index) => (
                <p key={item}>
                  <i>{String(index + 1).padStart(2, "0")}</i>
                  <span>{item}</span>
                  <strong>+</strong>
                </p>
              ))}
            </div>
          </section>

          <section className={styles.cFinalCta}>
            <div className={styles.cFinalShape} aria-hidden="true" />
            <p>On commence par une question simple.</p>
            <h4>Où en est votre projet aujourd’hui ?</h4>
            <button type="button">
              {promise.primaryAction} <Arrow />
            </button>
            <span>Gratuit · 3 minutes · Sans engagement</span>
          </section>

          <footer className={styles.cFooter}>
            <div>
              <Brand />
              <p>
                Créer une entreprise peut être plus simple quand on sait qui demander.
              </p>
            </div>
            <div>
              <span>Créer son entreprise</span>
              <span>Trouver une fiduciaire</span>
              <span>Ressources</span>
            </div>
            <p>© Fidusearch · Suisse</p>
          </footer>
        </MockBrowser>

        <MobileShell concept="c">
          <div className={styles.mobileCHeader}>
            <Brand />
            <details className={styles.mobileCMenu}>
              <summary aria-label="Ouvrir le menu">Menu</summary>
              <nav aria-label="Navigation mobile de la maquette C">
                <span>Créer son entreprise</span>
                <span>Trouver une fiduciaire</span>
                <span>Comment ça marche</span>
                <span>FAQ</span>
              </nav>
            </details>
          </div>
          <section className={styles.mobileCHero}>
            <p>UN PROJET À LA FOIS</p>
            <h3>{promise.title}</h3>
            <span>{conceptCDescription}</span>
            <button type="button">
              {promise.primaryAction} <Arrow />
            </button>
            <div className={styles.mobileCReassurance}>
              <span>3 min</span>
              <span>Sans engagement</span>
              <span>Résultat immédiat</span>
            </div>
          </section>
          <div className={styles.mobileCJourney}>{diagnosticPreview(true)}</div>
          <div className={styles.mobileCProof}>
            Un diagnostic pour structurer votre projet.
          </div>
          <section className={styles.mobileBenefits}>
            <p>CE QUE VOUS RECEVEZ</p>
            {conceptCBenefits.map((item, index) => (
              <div key={item.id}>
                <span>0{index + 1}</span>
                <strong>{item.title}</strong>
              </div>
            ))}
          </section>
        </MobileShell>
      </div>
    </section>
  );
}

export default function DesignExplorationPage() {
  return (
    <main className={styles.exploration} data-design-exploration>
      <header className={styles.labHeader}>
        <a href="#overview" className={styles.labBrand}>
          <Brand />
          <span>Design exploration · 01</span>
        </a>
        <nav aria-label="Navigation entre les concepts">
          {directions.map((direction) => (
            <a key={direction.id} href={`#concept-${direction.id}`}>
              <span>{direction.label}</span>
              {direction.name}
            </a>
          ))}
        </nav>
      </header>

      <section id="overview" className={styles.overview}>
        <div>
          <p className={styles.overviewEyebrow}>Fidusearch · Exploration landing page</p>
          <h1>Trois façons de rendre la création d’entreprise plus claire.</h1>
          <p>
            Une comparaison en conditions réalistes : même promesse, même parcours, trois
            expériences de marque volontairement différentes.
          </p>
        </div>
        <div className={styles.overviewLegend}>
          <span>Maquettes de travail</span>
          <p>
            Aucune donnée, preuve sociale ou estimation présentée ici ne constitue une
            promesse réelle.
          </p>
        </div>
      </section>

      <section className={styles.directionIndex} aria-label="Résumé des directions">
        {directions.map((direction) => (
          <a
            key={direction.id}
            href={`#concept-${direction.id}`}
            data-concept={direction.id}
          >
            <span>{direction.label}</span>
            <strong>{direction.name}</strong>
            <p>{direction.position}</p>
            <Arrow />
          </a>
        ))}
      </section>

      <ConceptA />
      <ConceptB />
      <ConceptC />

      <footer className={styles.labFooter}>
        <Brand />
        <p>
          Exploration visuelle indépendante · aucune intégration à la landing principale
        </p>
        <a href="#overview">Revenir en haut ↑</a>
      </footer>
    </main>
  );
}
