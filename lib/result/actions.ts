import type { DiagnosticBookingValues } from "@/lib/booking/validation";
import type { MoneyRange } from "@/types/analysis";
import type { DiagnosticSession } from "@/types/diagnostic";
import type { ReportItem } from "@/types/report";

const numberFormatter = new Intl.NumberFormat("fr-CH", {
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("fr-CH", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const REPORT_DISCLAIMER =
  "Ce rapport est fourni à titre informatif et ne remplace pas un conseil juridique, fiscal ou fiduciaire personnalisé.";

const REPORT_TOKEN_NAMES = {
  background: "--ds-background",
  foreground: "--ds-foreground",
  surface: "--ds-surface",
  surfaceSubtle: "--ds-surface-subtle",
  muted: "--ds-muted",
  mutedForeground: "--ds-muted-foreground",
  border: "--ds-border",
  primary: "--ds-primary",
  primaryHover: "--ds-primary-hover",
  primaryForeground: "--ds-primary-foreground",
  brandSoft: "--ds-brand-soft",
  warning: "--ds-warning",
  warningSoft: "--ds-warning-soft",
  danger: "--ds-danger",
  dangerSoft: "--ds-danger-soft",
} as const;

export type ReportPrintPalette = Record<keyof typeof REPORT_TOKEN_NAMES, string>;

export function formatMoneyRange(range: MoneyRange) {
  return `CHF ${numberFormatter.format(range.min)} – ${numberFormatter.format(range.max)}`;
}

export function formatMoney(value: number) {
  return `CHF ${numberFormatter.format(value)}`;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "'": "&#39;",
      '"': "&quot;",
    };
    return entities[character] ?? character;
  });
}

function safeCssValue(value: string, fallback: string) {
  const normalized = value.trim();
  return /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,/%]+\))$/i.test(normalized)
    ? normalized
    : fallback;
}

function readReportPalette(): ReportPrintPalette {
  const styles = getComputedStyle(document.documentElement);
  const fallbacks: ReportPrintPalette = {
    background: "Canvas",
    foreground: "CanvasText",
    surface: "Canvas",
    surfaceSubtle: "Canvas",
    muted: "Canvas",
    mutedForeground: "CanvasText",
    border: "CanvasText",
    primary: "CanvasText",
    primaryHover: "CanvasText",
    primaryForeground: "Canvas",
    brandSoft: "Canvas",
    warning: "CanvasText",
    warningSoft: "Canvas",
    danger: "CanvasText",
    dangerSoft: "Canvas",
  };

  return Object.fromEntries(
    Object.entries(REPORT_TOKEN_NAMES).map(([key, token]) => [
      key,
      safeCssValue(
        styles.getPropertyValue(token),
        fallbacks[key as keyof ReportPrintPalette],
      ),
    ]),
  ) as ReportPrintPalette;
}

function priorityLabel(item: ReportItem) {
  return `<span class="priority priority-${item.priority}">${escapeHtml(item.priorityLabel)}</span>`;
}

function reportItemList(
  items: readonly ReportItem[],
  options: { ordered?: boolean; checklist?: boolean; timeline?: boolean } = {},
) {
  const listClass = options.timeline
    ? "timeline"
    : options.checklist
      ? "checklist"
      : "cards";
  const tag = options.ordered ? "ol" : "ul";

  return `<${tag} class="${listClass}">${items
    .map(
      (item) => `<li>
        ${options.timeline ? `<span class="timeline-index">${item.order}</span>` : ""}
        ${options.checklist ? '<span class="check-box" aria-hidden="true"></span>' : ""}
        <div class="item-content">
          <div class="item-heading">
            <strong>${escapeHtml(item.title)}</strong>
            ${priorityLabel(item)}
          </div>
          <p>${escapeHtml(item.description)}</p>
          ${item.estimatedTime ? `<p class="meta"><b>Temps indicatif</b> · ${escapeHtml(item.estimatedTime)}</p>` : ""}
          <p class="meta"><b>Pourquoi</b> · ${escapeHtml(item.why)}</p>
          <p class="risk"><b>Risque évité</b> · ${escapeHtml(item.riskAvoided)}</p>
        </div>
      </li>`,
    )
    .join("")}</${tag}>`;
}

function paletteVariables(palette: ReportPrintPalette) {
  return Object.entries(palette)
    .map(([key, value]) => `--report-${key}: ${value};`)
    .join("\n");
}

export function buildDiagnosticReportHtml(
  session: DiagnosticSession,
  contact: DiagnosticBookingValues,
  options: {
    generatedAt?: Date;
    palette?: ReportPrintPalette;
  } = {},
) {
  const { analysis, answers, report } = session;
  const generatedAt = options.generatedAt ?? new Date();
  const palette = options.palette ?? readReportPalette();
  const recurring = analysis.budget.recurringMonthly
    ? formatMoneyRange(analysis.budget.recurringMonthly)
    : "À définir avec l’expert";
  const capital = analysis.budget.capitalRequirement
    ? formatMoney(analysis.budget.capitalRequirement.minimumPaidIn)
    : "Non applicable";
  const fullName = `${contact.firstName} ${contact.lastName}`.trim();

  return `<!doctype html>
<html lang="fr-CH">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Votre feuille de route personnalisée · Fidusearch</title>
  <style>
    :root {
      color-scheme: light;
      ${paletteVariables(palette)}
      font-family: Arial, Helvetica, sans-serif;
      color: var(--report-foreground);
      background: var(--report-background);
    }
    * { box-sizing: border-box; }
    body { margin: 0; background: var(--report-background); color: var(--report-foreground); }
    .document { width: 210mm; margin: 0 auto; background: var(--report-surface); box-shadow: 0 16px 50px color-mix(in srgb, var(--report-foreground) 12%, transparent); }
    .running-header, .running-footer { display: none; }
    .cover { position: relative; display: flex; min-height: 297mm; flex-direction: column; justify-content: space-between; overflow: hidden; padding: 24mm 20mm 18mm; color: var(--report-primaryForeground); background: var(--report-primary); break-after: page; }
    .cover::after { position: absolute; right: -30mm; bottom: -35mm; width: 125mm; height: 125mm; border: 1px solid color-mix(in srgb, var(--report-primaryForeground) 22%, transparent); border-radius: 50%; content: ""; }
    .brand { display: inline-flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 700; letter-spacing: -.02em; }
    .brand-mark { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 10px; color: var(--report-primary); background: var(--report-brandSoft); }
    .cover-main { position: relative; z-index: 1; max-width: 150mm; }
    .eyebrow { margin: 0 0 9mm; font-size: 10px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; opacity: .72; }
    h1 { max-width: 145mm; margin: 0; font-size: 39px; line-height: 1.05; letter-spacing: -.045em; }
    .cover-subtitle { max-width: 130mm; margin: 8mm 0 0; font-size: 17px; line-height: 1.55; opacity: .8; }
    .cover-meta { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; overflow: hidden; border: 1px solid color-mix(in srgb, var(--report-primaryForeground) 18%, transparent); border-radius: 14px; background: color-mix(in srgb, var(--report-primaryForeground) 18%, transparent); }
    .cover-meta div { padding: 5mm; background: color-mix(in srgb, var(--report-primary) 90%, transparent); }
    .cover-meta span, .metric span { display: block; margin-bottom: 2mm; font-size: 9px; letter-spacing: .06em; text-transform: uppercase; opacity: .66; }
    .cover-meta strong { font-size: 13px; }
    .page { padding: 18mm 17mm 20mm; break-before: page; }
    .page:first-of-type { break-before: auto; }
    .page-kicker { margin: 0 0 2mm; color: var(--report-primary); font-size: 9px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
    .documents-page { page: documents; }
    .documents-page .page-kicker::before { display: block; margin-bottom: 7mm; padding-bottom: 3mm; border-bottom: 1px solid var(--report-border); color: var(--report-mutedForeground); font-size: 8px; font-weight: 400; letter-spacing: 0; text-transform: none; content: "Fidusearch · Votre feuille de route personnalisée"; }
    h2 { margin: 0; font-size: 24px; line-height: 1.16; letter-spacing: -.025em; }
    h3 { margin: 8mm 0 3mm; color: var(--report-primary); font-size: 15px; }
    p { line-height: 1.55; }
    .lead { margin: 3mm 0 8mm; color: var(--report-mutedForeground); font-size: 12px; }
    .metrics { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm; margin: 7mm 0; }
    .metric { padding: 5mm; border: 1px solid var(--report-border); border-radius: 11px; background: var(--report-surfaceSubtle); }
    .metric strong { font-size: 14px; }
    .score-panel { display: grid; grid-template-columns: 36mm 1fr; gap: 6mm; align-items: center; margin: 7mm 0; padding: 6mm; border-radius: 13px; background: var(--report-brandSoft); }
    .score { font-size: 28px; font-weight: 700; color: var(--report-primary); }
    .score small { display: block; font-size: 9px; letter-spacing: .08em; text-transform: uppercase; }
    .score-copy strong { font-size: 14px; }
    .score-copy p { margin: 2mm 0 0; font-size: 11px; }
    .executive { padding: 6mm; border-left: 3px solid var(--report-primary); background: var(--report-surfaceSubtle); }
    .executive p { margin: 0; font-size: 12px; }
    ul, ol { margin: 0; padding: 0; list-style: none; }
    .timeline { margin-top: 7mm; }
    .timeline li { position: relative; display: grid; grid-template-columns: 9mm 1fr; gap: 4mm; padding-bottom: 3mm; break-inside: avoid; }
    .timeline li:not(:last-child)::after { position: absolute; top: 8mm; bottom: 0; left: 4.2mm; width: 1px; background: var(--report-border); content: ""; }
    .timeline-index { position: relative; z-index: 1; display: grid; width: 9mm; height: 9mm; place-items: center; border-radius: 50%; color: var(--report-primaryForeground); background: var(--report-primary); font-size: 10px; font-weight: 700; }
    .item-heading { display: flex; align-items: flex-start; justify-content: space-between; gap: 4mm; }
    .item-heading strong { font-size: 13px; line-height: 1.35; }
    .item-content > p { margin: 2mm 0 0; color: var(--report-mutedForeground); font-size: 10px; }
    .item-content .meta { color: var(--report-foreground); }
    .item-content .risk { color: var(--report-danger); }
    .priority { flex: none; padding: 1mm 2mm; border-radius: 999px; font-size: 7px; font-weight: 700; letter-spacing: .05em; }
    .priority-urgent { color: var(--report-danger); background: var(--report-dangerSoft); }
    .priority-important { color: var(--report-warning); background: var(--report-warningSoft); }
    .priority-optimization { color: var(--report-primary); background: var(--report-brandSoft); }
    .checklist { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm; margin-top: 7mm; }
    .checklist li { display: grid; grid-template-columns: 5mm 1fr; gap: 3mm; padding: 4mm; border: 1px solid var(--report-border); border-radius: 10px; break-inside: avoid; }
    .check-box { width: 4mm; height: 4mm; margin-top: .5mm; border: 1px solid var(--report-primary); border-radius: 3px; }
    .cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 3mm; margin-top: 7mm; }
    .cards li { padding: 4mm; border: 1px solid var(--report-border); border-radius: 10px; background: var(--report-surfaceSubtle); break-inside: avoid; }
    .appointment { margin-top: 8mm; padding: 7mm; border-radius: 14px; color: var(--report-primaryForeground); background: var(--report-primary); break-inside: avoid; }
    .appointment h3 { margin: 0; color: inherit; font-size: 19px; }
    .appointment p { margin: 3mm 0 0; font-size: 11px; opacity: .8; }
    .disclaimer { margin-top: 8mm; padding-top: 4mm; border-top: 1px solid var(--report-border); color: var(--report-mutedForeground); font-size: 8px; line-height: 1.5; }
    @page {
      size: A4;
      margin: 16mm 14mm 18mm;
      @top-left { content: "Fidusearch · Votre feuille de route personnalisée"; color: var(--report-mutedForeground); font-size: 8px; }
      @bottom-left { content: "VYDA SA · Fidusearch"; color: var(--report-mutedForeground); font-size: 8px; }
      @bottom-right { content: "Page " counter(page) " / " counter(pages); color: var(--report-mutedForeground); font-size: 8px; }
    }
    @page:left {
      @top-left { content: "Fidusearch · Votre feuille de route personnalisée"; color: var(--report-mutedForeground); font-size: 8px; }
      @bottom-left { content: "VYDA SA · Fidusearch"; color: var(--report-mutedForeground); font-size: 8px; }
    }
    @page:right {
      @top-left { content: "Fidusearch · Votre feuille de route personnalisée"; color: var(--report-mutedForeground); font-size: 8px; }
      @bottom-left { content: "VYDA SA · Fidusearch"; color: var(--report-mutedForeground); font-size: 8px; }
    }
    @page documents {
      @top-left { content: none; }
      @bottom-left { content: "VYDA SA · Fidusearch"; color: var(--report-mutedForeground); font-size: 8px; }
    }
    @page:first {
      @top-left { content: none; }
      @bottom-left { content: none; }
    }
    @media print {
      body { background: var(--report-surface); print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .document { width: auto; margin: 0; box-shadow: none; }
      .cover { min-height: 265mm; margin: -16mm -14mm -18mm; padding: 24mm 20mm 18mm; }
      .page { min-height: 263mm; padding: 0; }
    }
    @media screen and (max-width: 800px) {
      .document { width: 100%; }
      .cover { min-height: 100vh; padding: 28px; }
      .page { padding: 28px 22px; }
      .metrics, .checklist, .cards { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="running-header"><span>Fidusearch</span><span>Votre feuille de route personnalisée</span></div>
  <div class="running-footer"><span>VYDA SA · Fidusearch</span><span>${escapeHtml(REPORT_DISCLAIMER)}</span></div>
  <main class="document">
    <section class="cover">
      <div class="brand"><span class="brand-mark">F</span><span>Fidusearch</span></div>
      <div class="cover-main">
        <p class="eyebrow">Business Start 360 · Rapport personnalisé</p>
        <h1>Votre feuille de route personnalisée</h1>
        <p class="cover-subtitle">Une lecture structurée de votre projet pour savoir quoi décider, préparer et vérifier.</p>
      </div>
      <dl class="cover-meta">
        <div><span>Prospect</span><strong>${escapeHtml(fullName)}</strong></div>
        <div><span>Date</span><strong>${escapeHtml(dateFormatter.format(generatedAt))}</strong></div>
        <div><span>Activité</span><strong>${escapeHtml(answers.activity)}</strong></div>
        <div><span>Canton</span><strong>${escapeHtml(contact.canton)}</strong></div>
      </dl>
    </section>

    <section class="page">
      <p class="page-kicker">Résumé exécutif</p>
      <h2>Votre projet en un coup d’œil</h2>
      <p class="lead">Synthèse générée à partir des réponses fournies au diagnostic.</p>
      <div class="executive"><p>${escapeHtml(report.summary.activity)}</p></div>
      <div class="score-panel">
        <div class="score">${report.score.score}<small>sur 100</small></div>
        <div class="score-copy"><strong>${escapeHtml(report.score.label)}</strong><p>${escapeHtml(report.score.explanation)}</p></div>
      </div>
      <div class="metrics">
        <div class="metric"><span>Forme recommandée</span><strong>${escapeHtml(report.legalFormRecommendations.primary.label)}</strong></div>
        <div class="metric"><span>Budget initial estimé</span><strong>${escapeHtml(formatMoneyRange(analysis.budget.setup))}</strong></div>
        <div class="metric"><span>Budget mensuel estimé</span><strong>${escapeHtml(recurring)}</strong></div>
        <div class="metric"><span>Délai global estimé</span><strong>${escapeHtml(analysis.timeline.label)}</strong></div>
        <div class="metric"><span>Capital à libérer</span><strong>${escapeHtml(capital)}</strong></div>
        <div class="metric"><span>Niveau de préparation</span><strong>${escapeHtml(report.score.label)}</strong></div>
      </div>
      <h3>Recommandation de forme juridique</h3>
      <p>${escapeHtml(report.legalFormRecommendations.explanation)}</p>
      <ul class="cards">${report.legalFormRecommendations.primary.reasons
        .map(
          (reason) =>
            `<li><div class="item-content"><p>${escapeHtml(reason)}</p></div></li>`,
        )
        .join("")}</ul>
    </section>

    <section class="page">
      <p class="page-kicker">Timeline des démarches</p>
      <h2>Votre feuille de route</h2>
      <p class="lead">Les étapes sont classées selon leur priorité et leur ordre conseillé.</p>
      ${reportItemList(report.roadmap, { ordered: true, timeline: true })}
    </section>

    <section class="page documents-page">
      <p class="page-kicker">Préparation</p>
      <h2>Checklist des documents</h2>
      <p class="lead">Cochez les pièces réunies avant votre échange avec une fiduciaire.</p>
      ${reportItemList(report.documents, { checklist: true })}
      <h3>Obligations à confirmer</h3>
      ${reportItemList(report.obligations)}
    </section>

    <section class="page">
      <p class="page-kicker">Décisions et vigilance</p>
      <h2>Les sujets à traiter en priorité</h2>
      <h3>Points de vigilance</h3>
      ${reportItemList(report.alerts)}
    </section>

    <section class="page">
      <p class="page-kicker">Plan d’action</p>
      <h2>Prochaines actions</h2>
      ${reportItemList(report.nextActions, { ordered: true, timeline: true })}
      <div class="appointment">
        <h3>Faites valider cette feuille de route</h3>
        <p>Réservez un diagnostic gratuit avec une fiduciaire adaptée pour confirmer les hypothèses, les délais et les obligations propres à votre situation.</p>
      </div>
      <p class="disclaimer">${escapeHtml(REPORT_DISCLAIMER)} ${escapeHtml(report.disclaimer)}</p>
    </section>
  </main>
</body>
</html>`;
}

export function printDiagnosticReport(
  session: DiagnosticSession,
  contact: DiagnosticBookingValues,
) {
  const reportWindow = window.open("", "_blank", "width=960,height=900");
  if (!reportWindow) return false;

  reportWindow.opener = null;
  reportWindow.document.open();
  reportWindow.document.write(
    buildDiagnosticReportHtml(session, contact, { palette: readReportPalette() }),
  );
  reportWindow.document.close();
  reportWindow.focus();
  reportWindow.setTimeout(() => reportWindow.print(), 350);
  return true;
}
