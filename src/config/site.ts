// Single place for the facts that change: dates, prices, links, tracking IDs.

export const site = {
  name: 'Palm Beach Dental Academy',
  legalName: 'Palm Beach Dental Academy LLC',
  tagline: 'Live Patient Training. Cosmetic Excellence. Case Acceptance.',
  phoneDisplay: '(561) 467-7516',
  phoneHref: 'tel:+15614677516',
  email: 'palmbeachdentalacademy@gmail.com',
  addressLines: ['11989 Southern Boulevard,', 'Royal Palm Beach, FL 33411'],
  metaPixelId: '2020137301942460',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Live Patient Intensive', href: '/live-patient-intensive' },
  { label: 'One on One', href: '/one-on-one' },
  { label: 'About Us', href: '/about' },
  { label: 'Testimonials', href: '/testimonials' },
];

export const joinHref = '/#join';

export const membership = {
  price: '$3,600',
  // TODO: paste the new $3,600 Stripe payment links here. While a link is empty,
  // its button opens an email to the academy instead of a checkout.
  foundingCheckoutUrl: '',
  standardCheckoutUrl: '',
  // Founding Member Special: January 1 to March 31, 2027. The site promotes it from
  // launch and switches to the standard offer automatically after foundingEnd (US Eastern).
  foundingStart: '2027-01-01',
  foundingEnd: '2027-03-31',
};

export const intensive = {
  dates: 'April 23–24, 2027',
  datesLong: 'Friday and Saturday, April 23–24, 2027',
  location: 'Royal Palm Beach, Florida',
  seats: 'Limited to 5–6 doctors',
  ce: '18 CE credits',
  tuition: '$5,500',
  checkoutUrl: 'https://buy.stripe.com/14A00j46r9QTfZk1fEdUY0f',
  heroVideoId: 'cxRRmFUzDKU',
  shortVideoIds: ['K_sa5yR_Xlk', '4qaaUQXZwFA', 'DGtSNFUia_I', 'y2tU-Dca2P8', 'xxRYn9jKQlE'],
};

export const oneOnOne = {
  price: '$590',
  checkoutUrl: 'https://buy.stripe.com/8x23cv46r5AD9AWcYmdUY0a',
};

export const testimonialVideos = {
  intensive: ['DnofRq7sP0s', 'WDMwxEmePCM', 'Q-SQjDAYb3M'],
  photography: ['0TB7uGqJG14', 'hacUFdrl0Dg', 'lOSmetRyjV0'],
};

// LeadConnector (GoHighLevel) form tracking used by the registration form.
export const leadConnector = {
  endpoint: 'https://backend.leadconnectorhq.com/external-tracking/events',
  trackingId: 'tk_f0ebf69f45f64960abe938ff34d4604a',
  locationId: 'aZ326tH420qpYMc9DTFN',
  sourceFieldId: 'sA3ChaeZBgzjPzsGQfNX',
  courseDateFieldId: 'yrMgTa1BAVtNwuwyIYkq',
};

export function checkoutOrEmail(url: string, subject: string) {
  return url || `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
