/// <reference types="vite/client" />
/// <reference types="vite-svg-loader" />

interface ImportMetaEnv {
  readonly VITE_SITE_NAME: string
  readonly VITE_SITE_URL: string
  readonly VITE_SITE_TAGLINE: string
  readonly VITE_CONTACT_EMAIL: string
  readonly VITE_GA_MEASUREMENT_ID: string
  readonly VITE_UMAMI_SCRIPT_URL: string
  readonly VITE_UMAMI_WEBSITE_ID: string
  readonly VITE_GSC_VERIFICATION: string
  readonly VITE_ENABLE_ADS: string
  readonly VITE_ADSENSE_CLIENT_ID: string
  readonly VITE_PLAUSIBLE_API_HOST: string
  readonly VITE_PLAUSIBLE_DOMAIN: string
  readonly PACKAGE_VERSION: string
  readonly GIT_SHORT_SHA: string
  readonly PROD: boolean
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
