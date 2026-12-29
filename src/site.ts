// Links and details used across the website. Update them here, in one place.
// Every "Apply to Work With Me" button opens the Work With Me page (kingdomroe.com/apply),
// which shows the two offers side by side.
export const APPLY_URL = '/discovery-call/';

// The cohort application on Calendly: the questions, then a 20-minute call.
export const COHORT_APPLY_URL = 'https://calendly.com/d/dwcn-cp2-697';

// The Called & Visible™ Strategy Session. Its button books the session directly on Calendly.
export const STRATEGY = {
  name: 'Called & Visible™ Strategy Session',
  price: '$298',
  length: '60 minutes',
  url: 'https://calendly.com/kingdomroe/new-meeting',
};

// The Flodesk checkout link for the $7 Which Daughter Are You? mini quiz.
// Paste it between the quotes. While it is empty, the buy buttons show "Coming soon".
export const QUIZ_CHECKOUT_URL = '';

// The unlocked quiz, for buyers only. It is not linked anywhere on the website.
// Paste this link into Flodesk: as the checkout's after-purchase redirect, and as the
// "Take My Quiz" button in the delivery email. kingdomroe.com/mini-quiz sends people to the sales page.
export const QUIZ_UNLOCKED_URL = 'https://kingdomroe.com/which-daughter-quiz-irwphk9q/';

// The landing page for the FREE mini quiz (kingdomroe.com/which-daughter). Its button opens the free quiz at kingdomroe.com/mini-quiz.
// The 8-Day Shift version of the quiz is QUIZ_UNLOCKED_URL above: it ends with "You're done" and a download button, no offers.
export const QUIZ_PAGE = '/which-daughter/';

export const EMAIL = 'naomi@kingdomroe.com';

export const COHORT = {
  name: 'Visible & Launched™ 6-Month Cohort',
  method: 'The Called Method™',
  registrationCloses: 'January 9, 2027',
  begins: 'Tuesday, January 12, 2027',
  time: '5:00 PM Central',
  seats: 'An intimate cohort of no more than 12 women',
  price: '$3,997',
  // OPEN or CLOSED. true: the Join buttons go to kingdomroe.com/cohort-agreement, then Stripe.
  // false: they go to kingdomroe.com/cohort-full. Stripe also turns the link off by itself after 12 sales.
  open: true,
  // The Stripe payment link for the cohort ($3,997, Naomi Roe Coaching Materials account).
  url: 'https://buy.stripe.com/aFabJ1eoj9C87y53jngrS0o',
  // The next start date shown on the Cohort Full page.
  next: 'Monday, July 12, 2027',
  // The Flodesk opt-in link for "Remind me when enrollment opens". While empty, the button opens an email to Naomi.
  reminderUrl: '',
};

// The 90-Day Accelerated Launch Cohort. Its page is kingdomroe.com/accelerated-launch (terms, checkbox, then Stripe).
// Stripe account: Naomi Roe Coaching Materials. Product prod_VlSdYxts5a634h.
export const ACCELERATED = {
  name: '90-Day Accelerated Launch Cohort',
  begins: 'Tuesday, January 12, 2027',
  ends: 'Friday, April 9, 2027',
  enrollmentCloses: 'Sunday, January 10, 2027',
  originalPrice: '$2,500',
  price: '$997',
  // OPEN or CLOSED. false shows "Enrollment is closed" instead of the payment buttons.
  open: true,
  // Pay in Full: $997, no deposit.
  payInFull: 'https://buy.stripe.com/dRm9ATeojaGc19H1bfgrS0p',
  // Pay Monthly with automatic payments, enroll by January 5: $97 deposit today.
  // Then $325 is charged automatically on Jan 1, Feb 1 and Mar 1, 2027, and the plan ends.
  // The Zapier workflow "90-Day Auto Pay Schedule" sets the dates in Stripe after each checkout.
  monthlyDeposit: 'https://buy.stripe.com/6oU6oH5RNeWsbOl5rvgrS0x',
  // Pay Monthly, enroll January 6 to 10: $422 (the $97 deposit and the $325 January payment).
  // Then $325 due Feb 1 to 5 and Mar 1 to 5.
  monthlyJanuary: 'https://buy.stripe.com/9B600jgwr9C84lT2fjgrS0s',
  // The $325 monthly payment link. Send it in the payment reminder emails. Not shown on the website.
  monthlyPayment: 'https://buy.stripe.com/00wcN5cgb7u08C91bfgrS0t',
};

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Consulting', href: '/executive-consulting/' },
  { label: 'Coaching', href: '/executive-coaching/' },
  { label: 'Prophetic Ministry', href: '/prophetic-ministry/' },
  { label: 'Prophetic Shepherding', href: '/prophetic-shepherding/' },
  { label: '90-Day Accelerated Launch', href: '/accelerated-launch/' },
];

// The one door: every button on the new site opens the Apply to Work With Me page (40-minute application call).
export const BOOK_URL = '/apply-to-work-with-me/';
export const BOOK_LABEL = 'Apply to Work With Me';

// The 8-Day Purposeful Content Shift™. Its page is kingdomroe.com/8-day-shift (not in the menu).
// `on`: true shows the seasonal pop-up on the website, which opens the 8-Day page.
// `url`: the Flodesk checkout or sign-up link for the Join buttons on the 8-Day page.
// While `url` is empty, the Join buttons say "Save My Seat" and open an email to Naomi.
export const CHALLENGE = {
  on: false,
  name: 'The 8-Day Purposeful Content Shift™',
  tagline: 'Shift Your Content. Shift Your Consciousness. Step Into Attraction.',
  dates: 'December 2 to 9, 2026', // shown on the 8-Day page and the pop-up
  time: '5:00 PM Central',
  price: '$8',
  url: 'https://kingdomroe.myflodesk.com/h3bhoq5dfp', // the Flodesk checkout link
  // The participants' portal: private, not linked on the website. Send it in the Flodesk welcome email.
  portal: '/8-day-shift-portal-fok2mhs2/',
  // The Google Form where participants turn in homework and screenshots. Empty: the button says "coming soon".
  homeworkForm: '',
};

// The Rules of Engagement™ prayer portal: kingdomroe.com/rules-of-engagement (not in the menu, hidden from search).
// Anyone can sign in with a name and email. Every sign-in is saved to the list in the back office (kingdomroe.com/back-office).
export const ROE = {
  name: 'The Rules of Engagement™',
  host: 'Prophet Naomi Shaffer',
  portal: 'https://kingdomroe.com/rules-of-engagement/',
  prayerLine: 'https://join.freeconferencecall.com/naomi123',
  // The prayer guide PDF in Google Drive (shared so anyone with the link can view it).
  guidePdf: 'https://drive.google.com/file/d/1bAa-T4jX1NZw1uw5AOcHUkkcM_6PviHi/view?usp=sharing',
  seedLink: 'https://buy.stripe.com/4gwaFc4A43lFgJqaEL',
  cashApp: '$KDROE3',
  cashAppLink: 'https://cash.app/$KDROE3',
  kingdomDaughters: 'https://www.skool.com/kingdom-daughters/about',
};
