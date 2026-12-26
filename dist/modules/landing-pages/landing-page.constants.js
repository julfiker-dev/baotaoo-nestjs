export var LandingPageStatus;
(function (LandingPageStatus) {
    LandingPageStatus["PUBLISHED"] = "published";
    LandingPageStatus["UNPUBLISHED"] = "unpublished";
})(LandingPageStatus || (LandingPageStatus = {}));
export const LANDING_UPLOAD_FOLDER = 'landing-pages';
export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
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
//# sourceMappingURL=landing-page.constants.js.map