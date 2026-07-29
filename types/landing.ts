export type LandingAction = {
  label: string;
  href: string;
  ariaLabel?: string;
};

export type LandingNavigationItem = {
  label: string;
  href: string;
};

export type LandingHeaderContent = {
  homeLabel: string;
  navigationLabel: string;
  mobileMenuLabel: string;
  navigation: readonly LandingNavigationItem[];
  action: LandingAction;
};

export type LandingFooterContent = {
  description: string;
  navigationLabel: string;
  navigation: readonly LandingNavigationItem[];
  contactLabel: string;
  contactHref: string;
  legalLinks: readonly LandingNavigationItem[];
  operatorNotice: string;
  copyright: string;
  location: string;
};

export type HeroPreviewCriterion = {
  label: string;
  value: string;
};

export type HeroContent = {
  id: string;
  eyebrow: string;
  titleBefore: string;
  titleEmphasis: string;
  titleAfter: string;
  description: string;
  primaryAction: LandingAction;
  secondaryAction: LandingAction;
  trustLabel: string;
  trustItems: readonly string[];
  preview: {
    overline: string;
    title: string;
    matchLabel: string;
    matchValue: string;
    criteria: readonly HeroPreviewCriterion[];
    status: string;
    disclaimer: string;
  };
};

export type BenefitItem = {
  index: string;
  title: string;
  description: string;
  proof: string;
};

export type BenefitsContent = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly BenefitItem[];
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export type HowItWorksContent = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  steps: readonly ProcessStep[];
  action: LandingAction;
};

export type BusinessFeature = {
  title: string;
  description: string;
};

export type BusinessStartContent = {
  id: string;
  badge: string;
  eyebrow: string;
  title: string;
  description: string;
  features: readonly BusinessFeature[];
  action: LandingAction;
  journeyLabel: string;
  journeyTitle: string;
  journeySteps: readonly string[];
  journeyFooter: string;
};

export type CreatorKitContent = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  contentsLabel: string;
  contents: readonly string[];
  format: string;
  action: LandingAction;
  previewTitle: string;
  previewEdition: string;
  previewChapters: readonly string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqContent = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly FaqItem[];
  expandLabel: string;
};

export type FinalCtaContent = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: LandingAction;
  secondaryAction: LandingAction;
  reassurance: string;
};

export type LandingSeoContent = {
  title: string;
  description: string;
  keywords: readonly string[];
  ogImageAlt: string;
};

export type LandingPageContent = {
  seo: LandingSeoContent;
  header: LandingHeaderContent;
  footer: LandingFooterContent;
  hero: HeroContent;
  benefits: BenefitsContent;
  howItWorks: HowItWorksContent;
  businessStart: BusinessStartContent;
  creatorKit: CreatorKitContent;
  faq: FaqContent;
  finalCta: FinalCtaContent;
};
