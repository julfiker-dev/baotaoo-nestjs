export enum LandingPageStatus {
  PUBLISHED = 'published',
  UNPUBLISHED = 'unpublished',
}

/** Folder under uploads/ for photos added in the page builder. */
export const LANDING_UPLOAD_FOLDER = 'landing-pages';

/** lowercase words split by single dashes: "eid-offer-2026" */
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Landing pages open at the site root (baotaoo.com/<slug>), so a slug may not
 * take the name of an existing storefront route.
 */
export const RESERVED_SLUGS = new Set([
  'admin',
  'api',
  'docs',
  'uploads',
  'login',
  'register',
  'forgot-password',
  'new-password',
  'verify-otp',
  'profile',
  'checkout',
  'contact-support',
  'products',
  'shop',
  'wishlist',
  'cancellation-policy',
  'faq',
  'how-to-order',
  'privacy',
  'shipping',
  'terms',
]);
