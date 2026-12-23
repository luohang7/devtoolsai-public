export interface FaqItem {
  question: string
  answer: string
}

export interface ToolCatalogItem {
  dir: string
  path: string
  i18nKey: string
  name: string
  description: string
  keywords: string[]
  category: string
  redirectFrom: string[]
}

export interface ToolSeoContent {
  seoTitle: string
  metaDescription: string
  whatIsHeading: string
  whatIs: string[]
  howToHeading: string
  howToSteps: string[]
  faqs: FaqItem[]
  relatedPaths: string[]
}
