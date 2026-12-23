export interface UtmFields {
  source: string
  medium: string
  campaign: string
  term: string
  content: string
}

export interface UtmPreset {
  id: string
  label: string
  fields: UtmFields
}

export interface BulkCampaignRow extends UtmFields {
  id: string
}

export interface BuiltUtmLink {
  baseUrl: string
  campaign: string
  url: string
  error: string | null
}

export const EMPTY_UTM_FIELDS: UtmFields = {
  source: '',
  medium: '',
  campaign: '',
  term: '',
  content: '',
};

export const UTM_PRESETS: UtmPreset[] = [
  {
    id: 'google-ads',
    label: 'Google Ads',
    fields: { source: 'google', medium: 'cpc', campaign: 'brand-search', term: '', content: '' },
  },
  {
    id: 'newsletter',
    label: 'Newsletter',
    fields: { source: 'newsletter', medium: 'email', campaign: 'weekly-digest', term: '', content: 'header-cta' },
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    fields: { source: 'twitter', medium: 'social', campaign: 'launch', term: '', content: 'thread' },
  },
  {
    id: 'product-hunt',
    label: 'Product Hunt',
    fields: { source: 'producthunt', medium: 'social', campaign: 'launch-day', term: '', content: 'maker-comment' },
  },
  {
    id: 'reddit',
    label: 'Reddit',
    fields: { source: 'reddit', medium: 'social', campaign: 'community', term: '', content: 'post' },
  },
];
